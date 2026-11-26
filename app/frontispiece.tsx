"use client";
import { useState } from "react";
import { SealedLetter } from "@/registry/default/sealed-letter/sealed-letter";
import { Instrument } from "./art";
import s from "./folio.module.css";
export function Frontispiece() {
  const [open, setOpen] = useState(false),
    [sound, setSound] = useState(false);
  return (
    <figure className={s.plate}>
      <div className={s.frame}>
        <Instrument />
        <div className={s.caption}>
          <span>Fig. 01 / Correspondence</span>
          <button aria-pressed={sound} onClick={() => setSound(!sound)}>
            Sound {sound ? "on" : "off"}
          </button>
        </div>
        <SealedLetter
          className={s.letter}
          open={open}
          onOpenChange={setOpen}
          sound={sound}
          openLabel="Break the wax seal"
        >
          <div className="invitation">
            <p className="label">An invitation</p>
            <h2>The dispatch office</h2>
            <p>Your first field reports are waiting.</p>
            <a href="/templates/dashboard">Enter the office →</a>
          </div>
        </SealedLetter>
        <figcaption>
          {open ? (
            <button onClick={() => setOpen(false)}>Reseal the letter</button>
          ) : (
            "Break the wax seal to read."
          )}
        </figcaption>
      </div>
    </figure>
  );
}
