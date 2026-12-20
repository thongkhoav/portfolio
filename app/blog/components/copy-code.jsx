"use client";

import { useEffect } from "react";

// Clipboard API first; the old selection copy for embedded browsers that block it.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

// Adds a "Copy" button to every code block in the post, so readers can paste
// the sample prompts straight into Claude.
export default function CopyCode({ selector = ".post-body pre" }) {
  useEffect(() => {
    const blocks = [...document.querySelectorAll(selector)];
    const added = [];
    for (const pre of blocks) {
      if (pre.querySelector(".copy-btn")) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "copy-btn";
      button.textContent = "Copy";
      button.setAttribute("aria-live", "polite");
      button.addEventListener("click", async () => {
        const text = pre.querySelector("code")?.innerText ?? pre.innerText;
        const ok = await copyText(text.trim());
        button.textContent = ok ? "Đã copy" : "Không copy được, bạn bôi đen để copy nhé";
        setTimeout(() => (button.textContent = "Copy"), 1800);
      });
      pre.appendChild(button);
      added.push(button);
    }
    return () => added.forEach((button) => button.remove());
  }, [selector]);

  return null;
}
