import React, { useEffect, useRef, useState } from "react";
import { Download, Copy, Check, Upload, Ticket, ExternalLink } from "lucide-react";

const LINKEDIN_POST = `A New Experience. A Safer Perspective.

I'm delighted to announce that I'll be attending the HSE Event, hosted by ESME Suez Student Chapter.
Health, Safety, and Environment are not merely professional requirements; they are essential pillars of responsible engineering and sustainable development. Creating safer workplaces, protecting people, and minimizing environmental impact are responsibilities that every future engineer should understand and embrace.

Through this event, I look forward to gaining valuable insights into HSE principles, exploring their real-world applications, and understanding how effective safety practices contribute to safer and more sustainable industrial environments.
I'm expecting a rich learning experience filled with practical knowledge, meaningful discussions, and the opportunity to connect with like-minded individuals who share a commitment to professional growth and a safer future.
Looking forward to an inspiring experience and new perspectives that extend beyond the event itself.

📍 Idea Space – Suez University
📅 Monday, 7 December 2026
See you there!

#ESME_SUSC 
#HSE 
#HealthSafetyEnvironment
 #Engineering
 #ProfessionalDevelopment 
#WE_CREATE_WE_LEAD`;

const TEMPLATE_SRC = "/ticket.jpeg";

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
  const [photoSrc, setPhotoSrc] = useState("");
  const [templateImg, setTemplateImg] = useState(null);
  const [userImg, setUserImg] = useState(null);
  const [copied, setCopied] = useState(false);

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

    // 1. رسم صورة التذكرة الأصلية كما هي
    ctx.drawImage(templateImg, 0, 0, width, height);

    // 2. رسم صورة المستخدم داخل المربع الأبيض ذي الزوايا الدائرية على اليمين[cite: 2]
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

    // 3. كتابة اسم المستخدم فقط أسفل HSE | EVENT وفوق المكان[cite: 2]
    const cleanName = fullName.trim();
    if (cleanName) {
      const nameX = width * 0.045;
      const nameY = height * 0.66;
      const maxNameWidth = width * 0.56;

      let fontSize = Math.round(height * 0.058);
      ctx.font = `700 ${fontSize}px system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif`;
      while (ctx.measureText(cleanName).width > maxNameWidth && fontSize > 16) {
        fontSize -= 2;
        ctx.font = `700 ${fontSize}px system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif`;
      }

      ctx.save();
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
      ctx.shadowBlur = 8;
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

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `HSE-Ticket-${(fullName.trim() || "guest").replace(/\s+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(LINKEDIN_POST);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-neutral-950 text-white">
      <nav className="border-b border-white/10 bg-neutral-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2 text-lg font-bold">
            <Ticket className="h-5 w-5 text-orange-500" />
            <span>HSE Event | ESME Suez</span>
          </div>
          <span className="text-sm text-neutral-400"></span>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* إدخال الاسم والصورة */}
          <div className="space-y-5 rounded-2xl border border-white/10 bg-neutral-900 p-6 lg:col-span-4">
            <h2 className="text-lg font-bold text-orange-400">بيانات التذكرة</h2>

            <div>
              <label className="mb-2 block text-sm text-neutral-300">الاسم</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="اكتب اسمك هنا"
                className="w-full rounded-xl border border-white/15 bg-neutral-950 px-4 py-2.5 text-white outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-neutral-300">الصورة الشخصية</label>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-orange-500/50 bg-neutral-950 px-4 py-4 text-sm text-neutral-200 hover:border-orange-500">
                <Upload className="h-4 w-4 text-orange-400" />
                <span>{photoSrc ? "تغيير الصورة" : "اختر صورة"}</span>
                <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
              </label>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              <Download className="h-4 w-4" />
              <span>تحميل التذكرة PNG</span>
            </button>
          </div>

          {/* معاينة التذكرة */}
          <div className="rounded-2xl border border-white/10 bg-neutral-900 p-6 lg:col-span-8">
            <h2 className="mb-4 text-lg font-bold text-orange-400">معاينة التذكرة</h2>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-neutral-950">
              <canvas ref={canvasRef} className="block h-auto w-full" />
            </div>
          </div>
        </div>

        {/* نص منشور LinkedIn */}
        <div className="rounded-2xl border border-white/10 bg-neutral-900 p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-orange-400">نص منشور LinkedIn</h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyPost}
                className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm font-medium hover:bg-white/15"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? "تم النسخ" : "نسخ النص"}</span>
              </button>
              <a
                href="https://www.linkedin.com/feed/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl bg-orange-500/20 px-4 py-2 text-sm font-medium text-orange-300 hover:bg-orange-500/30"
              >
                <span>فتح LinkedIn</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <pre
            dir="ltr"
            className="max-h-72 overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-neutral-950 p-4 text-left text-sm leading-relaxed text-neutral-200"
          >
            {LINKEDIN_POST}
          </pre>
        </div>
      </main>
    </div>
  );
}