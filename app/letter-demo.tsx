"use client";

import { useEffect, useRef, useState } from "react";
import { SealedLetter } from "@/registry/default/sealed-letter/sealed-letter";
import { Instrument } from "./art";

export function LetterDemo() {
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const status = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (accepted) confirmation.current?.focus({ preventScroll: true });
  }, [accepted]);

  function reseal() {
    status.current?.focus({ preventScroll: true });
    setOpen(false);
    setAccepted(false);
  }

  return (
    <div className="workbench">
      <div className="stage" aria-label="Sealed Letter preview">
        <Instrument />
        <div className="stage-head">
          <span className="label">Plate 01</span>
          <button
            className="sound"
            type="button"
            aria-pressed={sound}
            onClick={() => setSound(!sound)}
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 8v4h3l4 3V5L6 8H3Z" />
              <path
                d={
                  sound
                    ? "M13 7a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"
                    : "m13 8 4 4m0-4-4 4"
                }
              />
            </svg>
            Sound <span aria-hidden="true">{sound ? "on" : "off"}</span>
          </button>
        </div>
        <SealedLetter
          className="demo-letter"
          open={open}
          onOpenChange={setOpen}
          sound={sound}
        >
          <div className="invitation">
            <p className="label">
              {accepted ? "Access confirmed" : "An invitation"}
            </p>
            <h3 ref={confirmation} tabIndex={-1}>
              {accepted ? "You’re in." : "The Scriptorium"}
            </h3>
            <p>
              {accepted
                ? "You accepted the invitation in this demo."
                : "You’ve been invited to the editorial team’s workspace."}
            </p>
            {!accepted && (
              <button type="button" onClick={() => setAccepted(true)}>
                Accept invitation
              </button>
            )}
          </div>
        </SealedLetter>
        <div className="stage-foot label">
          <span>Correspondence</span>
          <span>Wax / paper</span>
        </div>
      </div>
      <div className="notes">
        <p className="label notes-label">Try the gesture</p>
        <h3>Break the seal.</h3>
        <p>
          Turn an invitation, message, or announcement into something worth
          opening. The message is real HTML; the wax and paper are the
          presentation.
        </p>
        <ol className="steps">
          <li>
            <span>01</span> The wax cracks.
          </li>
          <li>
            <span>02</span> The flap lifts.
          </li>
          <li>
            <span>03</span> The message is revealed.
          </li>
        </ol>
        <p role="status" ref={status} tabIndex={-1} className="demo-status">
          {accepted
            ? "Invitation accepted in this demo."
            : open
              ? "Letter open."
              : "Select the seal to open the letter."}
        </p>
        {open && (
          <button type="button" className="secondary" onClick={reseal}>
            Reseal letter
          </button>
        )}
      </div>
    </div>
  );
}
