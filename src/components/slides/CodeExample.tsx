import { useState } from "react";
import { buildDoc } from "./build-doc";
import { highlight, type Lang } from "./highlight";

export type CodeFile = { name: string; lang: Lang; code: string };

const join = (files: CodeFile[], lang: Lang) =>
  files
    .filter((f) => f.lang === lang)
    .map((f) => f.code)
    .join("\n");

type Props = { files: CodeFile[]; preview?: boolean; editable?: boolean };

export function CodeExample({ files, preview, editable }: Props) {
  const [active, setActive] = useState(0);
  const [draft, setDraft] = useState(files);
  const [ran, setRan] = useState(files);
  const file = draft[active]!;

  return (
    <div className={preview ? "code-wrap has-preview" : "code-wrap"}>
      <div className="code">
        <div className="code-bar">
          {files.map((f, i) => (
            <button key={f.name} aria-pressed={i === active} onClick={() => setActive(i)}>
              {f.name}
            </button>
          ))}
          {editable && (
            <span>
              <button onClick={() => setRan(draft)}>Run</button>
              <button
                onClick={() => {
                  setDraft(files);
                  setRan(files);
                }}
              >
                Reset
              </button>
            </span>
          )}
        </div>
        {editable ? (
          <textarea
            aria-label={`Edit ${file.name}`}
            spellCheck={false}
            value={file.code}
            onChange={(e) =>
              setDraft(draft.map((f, i) => (i === active ? { ...f, code: e.target.value } : f)))
            }
          />
        ) : (
          <pre tabIndex={0}>
            <code>{highlight(file.code, file.lang)}</code>
          </pre>
        )}
      </div>
      {preview && (
        // sandbox="" blocks scripts and same-origin access.
        <iframe
          title="Rendered preview"
          sandbox=""
          srcDoc={buildDoc(join(ran, "html"), join(ran, "css"))}
        />
      )}
    </div>
  );
}
