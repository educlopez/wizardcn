import { ObservatoryMark } from "./art";
import { FoundationDemo } from "./foundation-demo";
import { InstallCommand } from "./install-command";
import { siteOrigin } from "./site";

const names = ["tokens", "button", "input", "card"];
const urls = names
  .slice(1)
  .map((name) => `"${siteOrigin}/r/${name}.json"`)
  .join(" ");

export function Foundation() {
  return (
    <section id="foundation" aria-labelledby="foundation-title">
      <div className="foundation-heading">
        <ObservatoryMark />
        <div className="component-head">
          <div>
            <p className="label">03 / Foundations</p>
            <h2 id="foundation-title">The everyday kit.</h2>
          </div>
          <a href="#foundation-install">
            Install kit <span aria-hidden="true">→</span>
          </a>
        </div>
        <p className="foundation-lead">
          Button, Input and Card. Blue stone, engraved brass, and pale light,
          built for everyday interfaces.
        </p>
      </div>
      <FoundationDemo />
      <div className="install foundation-install" id="foundation-install">
        <div>
          <p className="label">shadcn registry</p>
          <h3>Build with the basics.</h3>
          <p>
            Install any piece on its own, or all three together. The shared
            tokens come with them; your app’s global theme stays yours.
          </p>
        </div>
        <div>
          <InstallCommand command={`npx shadcn@latest add ${urls}`} />
          <p className="item-links" aria-label="Foundation registry items">
            {names.map((name) => (
              <a key={name} href={`/r/${name}.json`}>
                {name}.json
              </a>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
