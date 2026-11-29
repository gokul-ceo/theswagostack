// Keep footer year current
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Click-to-copy for Maven coordinates
document.querySelectorAll(".artifact-copy").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.getAttribute("data-copy");
    const status = btn.querySelector(".copy-status");
    if (!value || !status) return;

    try {
      await navigator.clipboard.writeText(value);
      status.textContent = "Copied";
      window.setTimeout(() => {
        status.textContent = "Copy";
      }, 1800);
    } catch {
      status.textContent = "Select";
    }
  });
});

// Auto-calculate reading time for traditional HTML blog articles
const readingTimeEl = document.querySelector("[data-reading-time]");
const proseEl = document.querySelector("article .prose");
if (readingTimeEl && proseEl) {
  const words = (proseEl.textContent || "").trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  readingTimeEl.textContent = `${minutes} min read`;
}

// Subtle copy button for code blocks inside blog posts
document.querySelectorAll(".prose pre").forEach((pre) => {
  const code = pre.querySelector("code");
  if (!code) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "code-copy-btn";
  btn.textContent = "Copy";
  btn.setAttribute("aria-label", "Copy code snippet");

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent || "");
      btn.textContent = "Copied";
      window.setTimeout(() => {
        btn.textContent = "Copy";
      }, 1800);
    } catch {
      btn.textContent = "Error";
    }
  });

  pre.appendChild(btn);
});
