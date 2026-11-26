"use client";

import { useRef, useState } from "react";
import { Button } from "@/registry/default/button/button";
import styles from "./library.module.css";

export function CodeBlock({ code, label }: { code: string; label: string }) {
  const source = useRef<HTMLElement>(null);
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Code copied.");
    } catch {
      if (source.current) {
        const range = document.createRange();
        range.selectNodeContents(source.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setStatus("Code selected. Use your keyboard to copy it.");
    }
  }

  return (
    <div className={styles.codeBlock}>
      <div className={styles.codeBar}>
        <span>{label}</span>
        <Button
          type="button"
          size="sm"
          variant="outline"
          aria-label={`Copy ${label}`}
          onClick={copy}
        >
          Copy
        </Button>
      </div>
      <pre tabIndex={0} role="region" aria-label={label}>
        <code ref={source}>{code}</code>
      </pre>
      <p className={styles.codeStatus} role="status">
        {status}
      </p>
    </div>
  );
}
