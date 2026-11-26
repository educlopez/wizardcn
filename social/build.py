"""Render with one bounded Chrome process, then encode the link-preview formats."""
import os
from pathlib import Path
import shutil
import signal
import subprocess
import tempfile

SOCIAL = Path(__file__).resolve().parent
OUTPUT = SOCIAL.parent / "public" / "social"


def run(args, seconds):
    with subprocess.Popen(args, start_new_session=True) as process:
        try:
            status = process.wait(timeout=seconds)
        except subprocess.TimeoutExpired:
            os.killpg(process.pid, signal.SIGKILL)
            process.wait()
            raise
        if status:
            raise subprocess.CalledProcessError(status, args)


def ffmpeg(*args):
    run(["ffmpeg", "-nostdin", "-v", "error", "-y", *args], 45)


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="wizardcn-social-") as temp:
        path = Path(temp)
        run(["node", SOCIAL / "render.mjs", path], 58)
        frames = path / "%04d.png"
        still = path / "still.png"
        mp4 = path / "og-animated.mp4"
        gif = path / "og-animated.gif"
        ffmpeg("-framerate", "30", "-i", frames, "-an", "-c:v", "libx264",
               "-crf", "19", "-preset", "medium", "-pix_fmt", "yuv420p",
               "-movflags", "+faststart", "-threads", "2", mp4)
        ffmpeg("-framerate", "30", "-i", frames, "-filter_complex_threads", "1",
               "-filter_complex",
               "fps=15,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];"
               "[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle",
               "-gifflags", "+offsetting+transdiff", "-loop", "0", gif)
        if still.stat().st_size >= 600_000:
            optimized = path / "still-optimized.png"
            for levels in (128, 96, 72, 48):
                run(["magick", still, "-strip", "-channel", "RGB", "-posterize",
                     str(levels), "+channel", "-define", "png:compression-level=9",
                     "PNG24:" + str(optimized)], 20)
                if optimized.stat().st_size < 600_000:
                    still = optimized
                    break
        if gif.stat().st_size >= 3_000_000:
            run(["gifsicle", "-O3", "-b", gif], 30)
        assert still.stat().st_size < 600_000, (still.name, still.stat().st_size)
        assert gif.stat().st_size < 3_000_000, (gif.name, gif.stat().st_size)
        for source, name in ((still, "og-image.png"), (still, "og-animated-poster.png"),
                             (gif, gif.name), (mp4, mp4.name)):
            shutil.copyfile(source, OUTPUT / name)


if __name__ == "__main__":
    main()
