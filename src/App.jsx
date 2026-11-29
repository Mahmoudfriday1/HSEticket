import React, { useEffect, useRef, useState } from "react";
import {
  Download,
  Copy,
  Check,
  Upload,
  Ticket,
  ExternalLink,
  Phone,
  FileCheck2,
  Sparkles,
  Send,
} from "lucide-react";

const EVENT_URL = "https://esme-seven.vercel.app/";
const PAYMENT_NUMBER = "01155902416";
const TEMPLATE_SRC = "/ticket.jpeg";

// ضع هنا رابط Google Apps Script Web App الخاص بجوجل شيت بعد نشره كـ Web App
const GOOGLE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbxrOhf4dPG_ve3Yyv2O20lDNGecfXANnIkdQK7HaMpBudsu-aHmCLU7rInkaVUizKGZ/exec";

const LINKEDIN_POST = `Beyond Safety, Towards a Better Future!

Excited to share that I'll be attending SAFETYVERSE 2026, an HSE event organized by @ESME SU (Egyptian Society of Materials Engineers) – Suez University Student Chapter.

Looking forward to exploring the importance of Health, Safety & Environment in the industrial field, gaining practical insights, and learning how safety contributes to the future of engineering.

Register now and join us to explore the experience!

🔗 Registration link: ${EVENT_URL}

📍 Faculty of Petroleum & Mining Engineering – Suez University
📅 Monday, 7 December 2026

See you there!

#ESME_SUSC #SAFETYVERSE #HSE #WE_CREATE_WE_LEAD`;

const PACKAGES = [
  {
    id: "package-a",
    code: "Package A",
    price: 0,
    priceLabel: "FREE",
    title: "Package A (FREE) Event Attendance",
  },
  {
    id: "package-b",
    code: "Package B",
    price: 60,
    priceLabel: "60 EGP",
    title: "Package B (60 EGP) Event Attendance + Meal",
  },
  {
    id: "package-c",
    code: "Package C",
    price: 70,
    priceLabel: "70 EGP",
    title: "Package C (70 EGP) Event Attendance + Meal + Certificate of Attendance",
  },
  {
    id: "package-d",
    code: "Package D",
    price: 80,
    priceLabel: "80 EGP",
    title:
      "Package D (80 EGP) Event Attendance + Meal + Certificate of Attendance + ESME Note",
  },
];

function drawRoundedRectPath(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

export default function App() {
  const canvasRef = useRef(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedPkgId, setSelectedPkgId] = useState("package-a");
  const [receiptFileName, setReceiptFileName] = useState("");
  const [receiptPreview, setReceiptPreview] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusError, setStatusError] = useState(false);

  const [photoSrc, setPhotoSrc] = useState("");
  const [templateImg, setTemplateImg] = useState(null);
  const [userImg, setUserImg] = useState(null);
  const [copiedPost, setCopiedPost] = useState(false);
  const [copiedNumber, setCopiedNumber] = useState(false);

  const selectedPackage =
    PACKAGES.find((pkg) => pkg.id === selectedPkgId) || PACKAGES[0];
  const isPaidPackage = selectedPackage.price > 0;

  useEffect(() => {
    const img = new Image();
    img.src = TEMPLATE_SRC;
    img.onload = () => setTemplateImg(img);
  }, []);

  useEffect(() => {
    if (!photoSrc) {
      setUserImg(null);
      return;
    }
    const img = new Image();
    img.src = photoSrc;
    img.onload = () => setUserImg(img);
  }, [photoSrc]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !templateImg) return;

    const width = templateImg.naturalWidth || 1280;
    const height = templateImg.naturalHeight || 569;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, width, height);

    // 1. Original ticket template unchanged
    ctx.drawImage(templateImg, 0, 0, width, height);

    // 2. User photo inside the rounded box on the right
    const boxX = width * 0.685;
    const boxY = height * 0.255;
    const boxW = width * (0.882 - 0.685);
    const boxH = height * (0.698 - 0.255);
    const radius = width * 0.019;

    if (userImg) {
      ctx.save();
      drawRoundedRectPath(ctx, boxX, boxY, boxW, boxH, radius);
      ctx.clip();

      const imgRatio = userImg.naturalWidth / userImg.naturalHeight;
      const boxRatio = boxW / boxH;
      let drawW = boxW;
      let drawH = boxH;
      let drawX = boxX;
      let drawY = boxY;

      if (imgRatio > boxRatio) {
        drawW = boxH * imgRatio;
        drawX = boxX - (drawW - boxW) / 2;
      } else {
        drawH = boxW / imgRatio;
        drawY = boxY - (drawH - boxH) / 2;
      }

      ctx.drawImage(userImg, drawX, drawY, drawW, drawH);
      ctx.restore();
    }

    // 3. User name right above the white horizontal line above SAFTEYVERSE
    const cleanName = fullName.trim();
    if (cleanName) {
      const nameX = width * 0.045;
      const nameY = height * 0.452;
      const maxNameWidth = width * 0.56;

      let fontSize = Math.round(height * 0.05);
      ctx.font = `800 ${fontSize}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
      while (ctx.measureText(cleanName).width > maxNameWidth && fontSize > 16) {
        fontSize -= 2;
        ctx.font = `800 ${fontSize}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
      }

      ctx.save();
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 2;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(cleanName, nameX, nameY);
      ctx.restore();
    }
  }, [templateImg, userImg, fullName]);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhotoSrc(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const handleReceiptChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReceiptFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => setReceiptPreview(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage("");
    setStatusError(false);

    const payload = {
      timestamp: new Date().toISOString(),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      packageId: selectedPackage.id,
      packageTitle: selectedPackage.title,
      price: selectedPackage.price,
      paymentMethod: "Vodafone Cash",
      paymentNumber: PAYMENT_NUMBER,
      receiptFileName: receiptFileName || "",
      receiptDataUrl: receiptPreview || "",
    };

    try {
      if (GOOGLE_SHEET_WEBHOOK_URL.trim()) {
        await fetch(GOOGLE_SHEET_WEBHOOK_URL.trim(), {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify(payload),
        });
        setStatusMessage(
          `Registration submitted to Google Sheet for ${
            payload.fullName || "Attendee"
          } (${selectedPackage.title}).`
        );
      } else {
        setStatusMessage(
          `Registration ready for ${payload.fullName || "Attendee"} (${
            selectedPackage.title
          }). Add your Google Apps Script URL to save rows directly to Google Sheets.`
        );
      }
    } catch {
      setStatusError(true);
      setStatusMessage(
        "Could not send to Google Sheet right now. Please check your webhook URL and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `SAFETYVERSE-2026-Ticket-${(
      fullName.trim() || "attendee"
    ).replace(/\s+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_NUMBER);
      setCopiedNumber(true);
      setTimeout(() => setCopiedNumber(false), 2000);
    } catch {
      setCopiedNumber(false);
    }
  };

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(LINKEDIN_POST);
      setCopiedPost(true);
      setTimeout(() => setCopiedPost(false), 2000);
    } catch {
      setCopiedPost(false);
    }
  };

  return (
    <div
      dir="ltr"
      className="min-h-screen bg-[#09090b] text-white selection:bg-orange-500 selection:text-white"
    >
      {/* Top Navbar */}
      <nav className="sticky top-0 z-30 border-b border-orange-500/20 bg-[#09090b]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-black">
              <Ticket className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-extrabold tracking-wide text-white">
                SAFETYVERSE <span className="text-orange-500">2026</span>
              </span>
              <p className="text-xs text-neutral-400">
                ESME Suez Student Chapter • HSE Event
              </p>
            </div>
          </div>

          <a
            href="#ticket-studio"
            className="rounded-lg border border-orange-500/40 bg-orange-500/10 px-3.5 py-2 text-xs font-semibold text-orange-400 transition hover:bg-orange-500 hover:text-black"
          >
            Registration & Ticket
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-orange-500/10 via-[#09090b] to-[#09090b]">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-orange-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Faculty of Petroleum & Mining Engineering – Suez University</span>
          </div>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Beyond Safety,{" "}
            <span className="text-orange-500">Towards a Better Future!</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            Complete your registration, copy the Vodafone Cash number to
            transfer, pick your ticket package, download your ticket, and copy
            your LinkedIn post.
          </p>
        </div>
      </header>

      <main id="ticket-studio" className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        {/* Step 1: Registration + Step 2: Vodafone Cash + Live Ticket Preview */}
        <section className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleRegisterSubmit}
            className="space-y-6 rounded-2xl border border-white/10 bg-[#111114] p-6 lg:col-span-5"
          >
            {/* 1. Registration */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white">
                1. Registration & Ticket Details
              </h2>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-neutral-300">
                  Full Name (Shown above the white line) *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-white/15 bg-[#09090b] px-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none focus:border-orange-500"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-neutral-300">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-white/15 bg-[#09090b] px-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-neutral-300">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full rounded-xl border border-white/15 bg-[#09090b] px-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-neutral-300">
                  Your Photo (Shown on Ticket)
                </label>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-orange-500/50 bg-[#09090b] px-4 py-3.5 text-xs font-semibold text-neutral-200 transition hover:border-orange-500 hover:bg-orange-500/5">
                  <Upload className="h-4 w-4 text-orange-400" />
                  <span>{photoSrc ? "Change Photo" : "Upload Your Photo"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* 2. Vodafone Cash Transfer & Receipt */}
            <div className="space-y-3 rounded-xl border border-orange-500/30 bg-[#09090b] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  2. Payment Details (Vodafone Cash)
                </span>
                <span className="text-xs font-bold text-white">
                  {selectedPackage.priceLabel}
                </span>
              </div>

              {/* Single-line copyable Vodafone Cash number */}
              <div className="flex items-center justify-between gap-2 rounded-lg border border-orange-500/30 bg-[#111114] px-3 py-2">
                <div className="flex min-w-0 items-center gap-2 text-xs sm:text-sm">
                  <Phone className="h-4 w-4 shrink-0 text-orange-500" />
                  <span className="truncate text-neutral-300">
                    Vodafone Cash:{" "}
                    <strong className="select-all font-mono text-orange-400">
                      {PAYMENT_NUMBER}
                    </strong>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyNumber}
                  className="flex shrink-0 items-center gap-1.5 rounded-md bg-orange-500 px-2.5 py-1.5 text-xs font-bold text-black transition hover:bg-orange-400"
                >
                  {copiedNumber ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedNumber ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <p className="text-xs leading-relaxed text-neutral-400">
                {isPaidPackage
                  ? `Transfer ${selectedPackage.priceLabel} via Vodafone Cash to ${PAYMENT_NUMBER} and send the payment receipt via WhatsApp to the same number (or attach it below).`
                  : "Package A is FREE. If you pick a paid package below, transfer via Vodafone Cash to 01155902416 and send the payment receipt via WhatsApp to that number."}
              </p>

              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-[#111114] px-4 py-3 text-xs font-semibold text-neutral-200 transition hover:border-orange-500">
                <FileCheck2 className="h-4 w-4 text-orange-400" />
                <span className="truncate">
                  {receiptFileName
                    ? `Receipt: ${receiptFileName}`
                    : "Attach Payment Receipt (Optional)"}
                </span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleReceiptChange}
                  className="hidden"
                />
              </label>

              {receiptPreview && (
                <div className="overflow-hidden rounded-lg border border-white/10 bg-[#111114] p-2">
                  <img
                    src={receiptPreview}
                    alt="Payment Receipt Preview"
                    className="max-h-32 w-full rounded object-contain"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <button
                type="submit"
                disabled={submitting}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-orange-500 bg-orange-500/15 px-4 py-3 text-sm font-bold text-orange-300 transition hover:bg-orange-500 hover:text-black disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>
                  {submitting ? "Submitting..." : "Submit Registration"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleDownload}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-black transition hover:bg-orange-400"
              >
                <Download className="h-4 w-4" />
                <span>Download Ticket</span>
              </button>
            </div>

            {statusMessage && (
              <div
                className={`rounded-xl border p-3 text-xs ${
                  statusError
                    ? "border-red-500/40 bg-red-500/10 text-red-300"
                    : "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                }`}
              >
                {statusMessage}
              </div>
            )}
          </form>

          {/* Live Ticket Preview */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111114] p-6 lg:col-span-7">
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-white">
                  Live Ticket Preview
                </h2>
                <span className="rounded-md bg-white/5 px-2.5 py-1 text-xs font-semibold text-orange-400">
                  {selectedPackage.code} ({selectedPackage.priceLabel})
                </span>
              </div>

              <div className="overflow-hidden rounded-xl border border-orange-500/25 bg-[#09090b]">
                <canvas ref={canvasRef} className="block h-auto w-full" />
              </div>
            </div>

            <p className="mt-4 text-xs text-neutral-400">
              Your photo is placed inside the frame on the right and your name
              appears right above the white horizontal line.
            </p>
          </div>
        </section>

        {/* 3. Ticket Packages Section */}
        <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-white">
              3. Ticket Packages *
            </h2>
            <p className="text-xs text-neutral-400">
              Choose the package that fits you best.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {PACKAGES.map((pkg) => {
              const active = pkg.id === selectedPkgId;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPkgId(pkg.id)}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                    active
                      ? "border-orange-500 bg-orange-500/10 shadow-lg shadow-orange-500/10"
                      : "border-white/10 bg-[#09090b] hover:border-orange-500/40"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      active
                        ? "border-orange-500 bg-orange-500"
                        : "border-neutral-500"
                    }`}
                  >
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-black" />
                    )}
                  </span>
                  <span className="text-sm font-semibold leading-snug text-white">
                    {pkg.title}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* LinkedIn Caption Section */}
        <section className="rounded-2xl border border-white/10 bg-[#111114] p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-white">
                LinkedIn Post Caption
              </h2>
              <p className="text-xs text-neutral-400">
                Copy the post below and share it with your downloaded ticket on
                LinkedIn.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyPost}
                className="flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-bold text-black transition hover:bg-orange-400"
              >
                {copiedPost ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                <span>{copiedPost ? "Copied!" : "Copy Caption"}</span>
              </button>

              <a
                href="https://www.linkedin.com/feed/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#09090b] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-orange-500 hover:text-orange-400"
              >
                <span>Open LinkedIn</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-[#09090b] p-4 font-sans text-sm leading-relaxed text-neutral-200">
            {LINKEDIN_POST}
          </pre>
        </section>
      </main>
    </div>
  );
}
