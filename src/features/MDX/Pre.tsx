"use client";

import {
  AlertCircleIcon,
  CheckmarkCircle02Icon,
  Copy01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/shadcn/components/ui/button";

type CopyStatus = "Copied" | "Copy failed" | null;

const statusIcons = {
  Copied: CheckmarkCircle02Icon,
  "Copy failed": AlertCircleIcon,
};

export function Pre(props: React.ComponentProps<"pre">) {
  const [status, setStatus] = useState<CopyStatus>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  const handleCopy = async () => {
    let next: CopyStatus = "Copied";
    try {
      await navigator.clipboard.writeText(preRef.current?.textContent ?? "");
    } catch (error) {
      console.error("Copying code failed", error);
      next = "Copy failed";
    }
    setStatus(next);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setStatus(null), 2000);
  };

  return (
    <div className="group relative">
      <pre ref={preRef} {...props} />

      <Button
        variant="outline"
        size="icon-sm"
        onClick={handleCopy}
        aria-label="Copy code"
        className="absolute top-2 right-2 transition-opacity dark:bg-muted [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:focus-visible:opacity-100"
      >
        <HugeiconsIcon icon={status ? statusIcons[status] : Copy01Icon} />
      </Button>
      <span role="status" className="sr-only">
        {status}
      </span>
    </div>
  );
}
