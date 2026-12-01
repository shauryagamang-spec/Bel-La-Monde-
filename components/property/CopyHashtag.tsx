"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Hashtag chip — click copies it so guests can paste it straight into a post. */
export function CopyHashtag({ tag }: { tag: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(tag);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          /* clipboard blocked (insecure context / permissions) — chip still shows the tag */
        }
      }}
      className="inline-flex items-center gap-2.5 rounded-full bg-forest-900 px-5 py-2.5 font-display text-lg text-ivory transition-colors hover:bg-forest-800"
      aria-label={`Copy ${tag}`}
    >
      {tag}
      <span aria-live="polite" className="text-brass-300">
        {copied ? (
          <Check className="size-4" aria-label="Copied" />
        ) : (
          <Copy className="size-4" />
        )}
      </span>
    </button>
  );
}
