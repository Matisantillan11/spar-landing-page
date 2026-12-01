import { useState } from "react";
import { CheckIcon, CopyIcon } from "~/components/icons";
import { HERO } from "~/app/landing/_constants/landing-copy";
import { FOCUS_RING } from "~/app/landing/_constants/styles";
import { cn } from "~/utils/cn";
import type { CopyCommandProps } from "./types";

export default function CopyCommand({ command, label }: CopyCommandProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("copied");
    } catch {
      // Clipboard can be blocked (permissions, insecure origin); the text stays selectable.
      setStatus("failed");
    }
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="flex items-center gap-2 rounded-xl border border-border bg-card py-1.5 pr-1.5 pl-4">
        <code className="min-w-0 flex-1 text-left font-mono text-sm break-words select-all">
          <span aria-hidden="true" className="mr-2 text-gray-500">
            $
          </span>
          {command}
        </code>
        <button
          type="button"
          onClick={copy}
          aria-label={HERO.copy}
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground motion-reduce:transition-none",
            FOCUS_RING,
          )}
        >
          {status === "copied" ? <CheckIcon /> : <CopyIcon />}
        </button>
      </div>
      <output className="block min-h-5 text-sm text-muted-foreground">
        {status === "copied" && HERO.copied}
        {status === "failed" && HERO.copyFailed}
      </output>
    </div>
  );
}
