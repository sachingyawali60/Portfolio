"use client";

import { Download } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function ResumeLink({
  href,
  className,
}: {
  href: string;
  className: string;
}) {
  return (
    <a
      className={className}
      href={href}
      download
      onClick={() => trackEvent("resume_download")}
    >
      Download resume <Download size={17} />
    </a>
  );
}
