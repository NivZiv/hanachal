"use client";

import { useState } from "react";

export default function ShareButton({
  className,
  label = "שתף",
  title = "eBay HaNachal – להפיץ אור ושמחה",
  text = "מצאתי אתר שמפיץ אור, שמחה וחיזוק. שווה צפייה 🙏",
}: {
  className: string;
  label?: string;
  title?: string;
  text?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function onShare() {
    try {
      const url = window.location.href;

      if (navigator.share) {
        await navigator.share({ title, text, url });
        return;
      }

      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // המשתמש ביטל / נחסם — שקט
    }
  }

  return (
    <button type="button" onClick={onShare} className={className}>
      {copied ? "הועתק ✓" : label}
    </button>
  );
}
