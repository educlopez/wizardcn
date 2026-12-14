"use client";
import {
	getAudioContext,
	type MicrophoneState,
	type UseMicrophoneOptions,
	type UseMicrophoneResult,
} from "voice-glow";
import { useCallback, useEffect, useRef, useState } from "react";

const canCapture = () =>
	typeof navigator !== "undefined" &&
	typeof navigator.mediaDevices?.getUserMedia === "function";

/** Explicit opt-in. A late permission result is discarded after stop, hide or unmount. */
export function useSpellworkMicrophone(
	options?: Pick<UseMicrophoneOptions, "constraints">,
): UseMicrophoneResult {
	const [stream, setStream] = useState<MediaStream | null>(null);
	const [state, setState] = useState<MicrophoneState>("idle");
	const [error, setError] = useState<Error | null>(null);
	const [supported, setSupported] = useState(false);
	const live = useRef<MediaStream | null>(null),
		pending = useRef<Promise<MediaStream | null> | null>(null),
		version = useRef(0),
		mounted = useRef(false);
	const constraints = useRef(options?.constraints);
	useEffect(() => {
		constraints.current = options?.constraints;
	}, [options?.constraints]);
	const discard = useCallback(() => {
		version.current++;
		pending.current = null;
		const previous = live.current;
		live.current = null;
		previous?.getTracks().forEach((track) => track.stop());
	}, []);
	const stop = useCallback(() => {
		discard();
		setStream(null);
		setError(null);
		setState(canCapture() ? "idle" : "unsupported");
	}, [discard]);
	useEffect(() => {
		mounted.current = true;
		const available = canCapture();
		setSupported(available);
		if (!available) setState("unsupported");
		const hide = () => {
			if (document.hidden && (live.current || pending.current)) stop();
		};
		document.addEventListener("visibilitychange", hide);
		window.addEventListener("pagehide", stop);
		return () => {
			mounted.current = false;
			document.removeEventListener("visibilitychange", hide);
			window.removeEventListener("pagehide", stop);
			discard();
		};
	}, [discard, stop]);
	const start = useCallback(async (): Promise<MediaStream | null> => {
		if (!mounted.current || !canCapture()) {
			setState("unsupported");
			return null;
		}
		if (live.current) return live.current;
		if (pending.current) return pending.current;
		const request = ++version.current;
		const current = () => mounted.current && version.current === request;
		setState("requesting");
		setError(null);
		try {
			getAudioContext();
		} catch {
			/* The permission flow remains available. */
		}
		const connect = async () => {
			try {
				const signal = await navigator.mediaDevices.getUserMedia({
					audio: constraints.current ?? true,
				});
				if (!current()) {
					signal.getTracks().forEach((track) => track.stop());
					return null;
				}
				live.current = signal;
				signal.getAudioTracks().forEach((track) =>
					track.addEventListener(
						"ended",
						() => {
							if (live.current === signal) stop();
						},
						{ once: true },
					),
				);
				setStream(signal);
				setState("live");
				return signal;
			} catch (cause) {
				if (!current()) return null;
				const issue = cause instanceof Error ? cause : new Error(String(cause));
				setError(issue);
				setState(
					issue.name === "NotAllowedError" || issue.name === "SecurityError"
						? "denied"
						: "error",
				);
				return null;
			}
		};
		const job = connect();
		pending.current = job;
		void job.finally(() => {
			if (pending.current === job) pending.current = null;
		});
		return job;
	}, [stop]);
	return { stream, state, error, supported, start, stop };
}
