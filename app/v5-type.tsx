/* Text split into letters for the typing entrance: each letter fades in from a light blur,
   one after another. Screen readers get the plain text; the letters are hidden from them.
   `from` continues the count from an earlier line, so a title and its subtitle type as one. */
export const TYPE_STEP_MS = 18;

export function TypeText({ text, from = 0 }: { text: string; from?: number }) {
  let i = from;
  const words = text.split(' ');
  return (
    <>
      <span className="v5-sr">{text}</span>
      <span aria-hidden="true">
        {words.map((w, wi) => (
          <span key={wi}>
            {wi > 0 ? ' ' : null}
            <span className="v5-word">
              {Array.from(w).map((ch, ci) => (
                <span key={ci} className="v5-ch" style={{ ['--i' as string]: i++ }}>
                  {ch}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

/** Number of letters, for timing. */
export const typeLength = (text: string) => Array.from(text.replace(/ /g, '')).length;
