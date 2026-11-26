"use client";

import { useRef, useState } from "react";
import { Button } from "@/registry/default/button/button";

export function InstallCommand({ command }: { command: string }) {
  const [feedback, setFeedback] = useState("");
  const code = useRef<HTMLElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setFeedback("Command copied.");
    } catch {
      if (code.current) {
        const range = document.createRange();
        range.selectNodeContents(code.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setFeedback("Command selected. Copy it with your keyboard.");
    }
  }

  return (
    <div>
      <div className="command">
        <code ref={code}>{command}</code>
        <Button variant="outline" onClick={copy}>
          Copy
        </Button>
      </div>
      <p className="copy-feedback" role="status">
        {feedback}
      </p>
    </div>
  );
}
