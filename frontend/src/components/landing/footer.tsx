import Link from "next/link";

import { cn } from "@/lib/utils";

import { DelveMark } from "./delve-mark";
import { DELVE_GITHUB_URL } from "./links";

export type FooterProps = {
  className?: string;
};

export function Footer({ className }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className={cn("container-md mx-auto mt-24 px-4 pb-10", className)}>
      <div className="border-border flex flex-col gap-6 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <DelveMark className="size-5" />
          <span className="font-serif text-lg">Delve</span>
        </div>
        <div className="text-muted-foreground flex items-center gap-5 text-sm">
          <Link
            href="/workspace"
            className="hover:text-foreground transition-colors"
          >
            Workspace
          </Link>
          <a
            href={DELVE_GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
      <div className="text-muted-foreground mt-8 flex flex-col gap-1 font-mono text-[11px] tracking-[0.12em] uppercase sm:flex-row sm:justify-between">
        <span>Delve is a derivative of deer-flow (MIT).</span>
        <span>© {year} Delve</span>
      </div>
    </footer>
  );
}
