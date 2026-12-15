"use client";

import { FileDown } from "lucide-react";
import { downloadTextFile } from "@/lib/client-zip";

interface DownloadTextButtonProps {
  content: string;
  filename: string;
  label: string;
}

export function DownloadTextButton({
  content,
  filename,
  label,
}: DownloadTextButtonProps) {
  return (
    <button
      type="button"
      onClick={() =>
        downloadTextFile(content, filename, "text/markdown;charset=utf-8")
      }
      className="inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
      style={{
        backgroundColor: "var(--kh-surface)",
        borderColor: "var(--kh-border)",
        color: "var(--kh-text)",
      }}
    >
      <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
