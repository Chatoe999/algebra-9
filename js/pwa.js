/**
 * Установка PWA и шеринг.
 * Без внешних зависимостей: работает в обычном браузере и в standalone-режиме.
 */

import { t, getLang } from "./i18n.js";
import { toast } from "./ui.js";

const APP_URL = "https://chatoe999.github.io/algebra-9/";

let deferredPrompt = null;

export function isStandalone() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia?.("(display-mode: standalone)").matches ||
    navigator.standalone === true
  );
}

function isIos() {
  if (typeof navigator === "undefined") return false;
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
});

window.addEventListener("appinstalled", () => {
  deferredPrompt = null;
  toast(t("install.accepted"));
});

function showInstallHelp() {
  if (document.querySelector(".pwa-modal")) return;

  const ios = isIos();
  const steps = ios
    ? [t("install.iosStep1"), t("install.iosStep2"), t("install.iosStep3")]
    : [t("install.otherStep1"), t("install.otherStep2")];

  const wrap = document.createElement("div");
  wrap.className = "pwa-modal";
  wrap.innerHTML = `
    <div class="pwa-backdrop" data-close></div>
    <div class="pwa-dialog" role="dialog" aria-modal="true" aria-labelledby="pwa-title">
      <h2 id="pwa-title">${t("install.helpTitle")}</h2>
      <p class="small muted">${ios ? t("install.iosLead") : t("install.otherLead")}</p>
      <ol class="pwa-steps">
        ${steps.map((step) => `<li>${step}</li>`).join("")}
      </ol>
      <button class="btn btn-primary pwa-close" type="button" data-close>
        ${t("install.close")}
      </button>
    </div>`;

  const close = () => {
    wrap.remove();
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (event) => {
    if (event.key === "Escape") close();
  };

  document.body.append(wrap);
  wrap.addEventListener("click", (event) => {
    if (event.target.closest("[data-close]")) close();
  });
  document.addEventListener("keydown", onKey);
  wrap.querySelector(".pwa-close").focus();
}

export async function promptInstall() {
  if (isStandalone()) {
    toast(t("install.already"), "info");
    return;
  }

  if (deferredPrompt) {
    const event = deferredPrompt;
    deferredPrompt = null;
    try {
      event.prompt();
      const choice = await event.userChoice;
      if (choice?.outcome === "accepted") toast(t("install.accepted"));
    } catch {
      showInstallHelp();
    }
    return;
  }

  showInstallHelp();
}

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* пробуем старый способ */
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

async function nativeShare(payload) {
  if (!navigator.share) return "unsupported";
  try {
    await navigator.share(payload);
    return "shared";
  } catch (error) {
    return error?.name === "AbortError" ? "cancelled" : "failed";
  }
}

async function shareText({ title, text, url = APP_URL }) {
  const result = await nativeShare({ title, text, url });
  if (result === "shared" || result === "cancelled") return;
  const ok = await copyText(`${text} ${url}`);
  toast(ok ? t("share.copied") : t("share.failed"), ok ? "ok" : "info");
}

export async function shareApp() {
  await shareText({
    title: t("app.name"),
    text: t("share.appText"),
  });
}

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function buildResultCard(score, total, percent) {
  return new Promise((resolve) => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1080;
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(null);

      const lang = getLang();
      const sans =
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

      const bg = ctx.createLinearGradient(0, 0, 1080, 1080);
      bg.addColorStop(0, "#fbf7ef");
      bg.addColorStop(1, "#eef0ff");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1080);

      ctx.fillStyle = "rgba(79, 70, 229, 0.08)";
      ctx.beginPath();
      ctx.arc(980, 90, 260, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      roundRect(ctx, 90, 90, 900, 900, 48);
      ctx.shadowColor = "rgba(29, 36, 48, 0.16)";
      ctx.shadowBlur = 60;
      ctx.shadowOffsetY = 24;
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      ctx.textAlign = "center";
      ctx.fillStyle = "#4f46e5";
      ctx.font = `600 30px ${sans}`;
      ctx.fillText(t("share.cardEyebrow").toUpperCase(), 540, 220);

      ctx.fillStyle = "#1d2430";
      ctx.font = `700 190px ${sans}`;
      ctx.fillText(`${score} / ${total}`, 540, 480);

      ctx.fillStyle = "#4f46e5";
      ctx.font = `700 96px ${sans}`;
      ctx.fillText(`${percent}%`, 540, 620);

      ctx.fillStyle = "#77808f";
      ctx.font = `500 34px ${sans}`;
      ctx.fillText(t("share.cardCorrect"), 540, 690);

      ctx.strokeStyle = "#e7dfd1";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(220, 770);
      ctx.lineTo(860, 770);
      ctx.stroke();

      ctx.fillStyle = "#1d2430";
      ctx.font = `700 34px ${sans}`;
      ctx.fillText(lang === "ru" ? "Алгебра 9" : "Algebra 9", 540, 835);

      ctx.fillStyle = "#77808f";
      ctx.font = `400 26px ${sans}`;
      ctx.fillText("chatoe999.github.io/algebra-9", 540, 885);

      canvas.toBlob((blob) => resolve(blob), "image/png");
    } catch {
      resolve(null);
    }
  });
}

export async function shareResult({ score, total }) {
  const percent = total ? Math.round((score / total) * 100) : 0;
  const title = t("share.resultTitle");
  const text = t("share.resultText", { score, total, percent });

  try {
    const blob = await buildResultCard(score, total, percent);
    if (blob) {
      const file = new File([blob], "algebra9-result.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        const result = await nativeShare({ files: [file], title, text });
        if (result === "shared" || result === "cancelled") return;
      }
    }
  } catch {
    /* если картинку не удалось отправить — делимся текстом */
  }

  await shareText({ title, text });
}

export function initPwa() {
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-app-action]");
    if (!trigger) return;
    const action = trigger.dataset.appAction;
    if (action === "install") promptInstall();
    else if (action === "share") shareApp();
  });
}
