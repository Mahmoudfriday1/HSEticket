import React, { useState, useEffect, useRef } from 'react';
import { 
  Copy, 
  Check, 
  Download, 
  Upload, 
  Share2, 
  RefreshCw, 
  ZoomIn, 
  ZoomOut, 
  Move, 
  MapPin, 
  Calendar, 
  Sparkles, 
  ShieldCheck, 
  HardHat, 
  Leaf, 
  Users, 
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';

export default function App() {
  // State for user inputs
  const [fullName, setFullName] = useState('Sayed Ahmed Elsayed');
  const [jobTitle, setJobTitle] = useState('Materials Engineering Student');
  const [userImage, setUserImage] = useState(null);
  
  // Image framing controls
  const [zoom, setZoom] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);

  // Copy state & toast
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('customize'); // 'customize' | 'post'
  const [customBgImage, setCustomBgImage] = useState(null);

  // Canvas Ref
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const bgInputRef = useRef(null);

  // Post text for LinkedIn
  const linkedInPostText = `A New Experience. A Safer Perspective.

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

  // Default avatar image setup
  useEffect(() => {
    // Generate a clean default SVG avatar
    const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
      <rect width="100%" height="100%" fill="#1f2937"/>
      <circle cx="150" cy="110" r="60" fill="#f37021"/>
      <path d="M 50 270 C 50 190, 250 190, 250 270 Z" fill="#e5e7eb"/>
    </svg>`;
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.src = url;
    img.onload = () => setUserImage(img);
  }, []);

  // Handle uploaded user photo
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          setUserImage(img);
          setZoom(1);
          setOffsetX(0);
          setOffsetY(0);
        };
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle optional custom background template image
  const handleBgUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => setCustomBgImage(img);
      };
      reader.readAsDataURL(file);
    }
  };

  // Render Canvas Ticket
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Canvas resolution: 1280 x 569
    canvas.width = 1280;
    canvas.height = 569;

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (customBgImage) {
      // Draw uploaded custom template background
      ctx.drawImage(customBgImage, 0, 0, canvas.width, canvas.height);
    } else {
      // Programmatically draw high-fidelity ESME HSE Ticket template matching original design
      
      // 1. Base Gradient Background (Industrial Charcoal to Slate)
      const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      bgGrad.addColorStop(0, '#242830');
      bgGrad.addColorStop(0.5, '#191C22');
      bgGrad.addColorStop(1, '#0E1013');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle Background Industrial Grid / Pattern
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let j = 0; j < canvas.height; j += 40) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(canvas.width, j);
        ctx.stroke();
      }

      // Background bokeh & industrial light glows
      const glowGrad = ctx.createRadialGradient(250, 200, 10, 250, 200, 450);
      glowGrad.addColorStop(0, 'rgba(243, 112, 33, 0.15)');
      glowGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Safety Helmet visual outline on right background
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(1100, 300, 220, Math.PI, 0);
      ctx.stroke();
      ctx.restore();

      // Safety Glasses Visual Accent on table area
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(550, 380, 140, 70, 20);
      ctx.roundRect(710, 380, 140, 70, 20);
      ctx.stroke();
      ctx.restore();

      // 2. Left Side Geometric Orange Accents (ESME Orange Ribbon)
      ctx.save();
      // Poly 1 - Light orange sharp angle
      ctx.fillStyle = '#F37021';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(60, 0);
      ctx.lineTo(25, 569);
      ctx.lineTo(0, 569);
      ctx.closePath();
      ctx.fill();

      // Poly 2 - Outer Dark Orange accent
      ctx.fillStyle = '#D9580C';
      ctx.beginPath();
      ctx.moveTo(0, 120);
      ctx.lineTo(140, 0);
      ctx.lineTo(170, 0);
      ctx.lineTo(0, 280);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 3. Main ESME Logo (Top Left)
      ctx.save();
      ctx.translate(65, 30);
      
      // ESME Logo Container Box
      ctx.fillStyle = '#121418';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(0, 0, 260, 80, 12);
      ctx.fill();
      ctx.stroke();

      // ESME Text
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 42px "Arial Black", sans-serif';
      ctx.fillText('ESM', 20, 56);

      ctx.fillStyle = '#F37021';
      ctx.fillText('E', 125, 56);

      // Molten Metal Ladle Icon on top of 'E'
      ctx.fillStyle = '#F37021';
      ctx.beginPath();
      ctx.arc(140, 18, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFC107'; // molten drip
      ctx.beginPath();
      ctx.arc(140, 28, 4, 0, Math.PI * 2);
      ctx.fill();

      // Subtitle below ESME
      ctx.fillStyle = '#D1D5DB';
      ctx.font = '700 9px sans-serif';
      ctx.fillText('Egyptian Society of Materials Engineers', 20, 72);
      ctx.restore();

      // 4. Top Right Hashtag (#WE_CREATE_WE_LEAD)
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 18px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('#WE_CREATE_WE_LEAD', 1230, 50);

      // 5. Hexagonal Feature Icons (Middle Top Center)
      const hexes = [
        { x: 500, y: 110, icon: 'shield' },
        { x: 570, y: 70, icon: 'helmet' },
        { x: 640, y: 110, icon: 'leaf' },
        { x: 710, y: 70, icon: 'people' }
      ];

      hexes.forEach(h => {
        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 2;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i;
          const hx = 24 * Math.cos(angle);
          const hy = 24 * Math.sin(angle);
          if (i === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Draw simple inner icon
        ctx.fillStyle = '#F37021';
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 6. Huge Event Title: "HSE | EVENT"
      // White divider line above HSE
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(55, 250);
      ctx.lineTo(540, 250);
      ctx.stroke();

      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 78px "Arial Black", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('HSE', 55, 335);

      // Orange vertical divider
      ctx.fillStyle = '#F37021';
      ctx.fillRect(265, 268, 14, 70);

      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('EVENT', 300, 335);
      ctx.restore();

      // 7. User Name Rendered Right Below HSE | EVENT
      ctx.save();
      ctx.fillStyle = '#F37021';
      ctx.font = '900 32px sans-serif';
      ctx.textAlign = 'left';
      const cleanName = fullName.trim() || 'YOUR NAME HERE';
      ctx.fillText(cleanName, 58, 385);

      // Sub-role if provided
      if (jobTitle.trim()) {
        ctx.fillStyle = '#9CA3AF';
        ctx.font = '600 16px sans-serif';
        ctx.fillText(jobTitle.trim(), 58, 410);
      }
      ctx.restore();

      // 8. Location & Date Info at bottom left
      ctx.save();
      // Location Pin Icon + Text
      ctx.fillStyle = '#F37021';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('📍', 55, 465);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('IDEA SPACE - SUEZ UNIVERSITY', 90, 463);

      // Calendar Icon + Text (Keeping "Tuesday, 7 Dec" as requested!)
      ctx.fillStyle = '#F37021';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('📅', 55, 510);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('Tuesday, 7 Dec', 90, 508);
      ctx.restore();

      // 9. Bottom Right Social Media Branding & Helmet Badge
      ctx.save();
      // Small ESME Helmet badge
      ctx.fillStyle = '#121418';
      ctx.strokeStyle = '#F37021';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(1140, 270, 75, 75, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ESME', 1177, 310);
      ctx.fillStyle = '#F37021';
      ctx.font = '700 8px sans-serif';
      ctx.fillText('SUEZ CHAPTER', 1177, 325);

      // Social bar: f X ig yt tt /esmesusc
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 16px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('ⓕ 𝕏 ⓞ ⓨ 🎵 /esmesusc', 1230, 520);
      ctx.restore();
    }

    // 10. Draw User Photo inside Rounded Orange Frame (Right Side)
    // Frame Specs: x = 860, y = 115, w = 260, h = 260, radius = 38
    const frameX = 860;
    const frameY = 115;
    const frameWidth = 260;
    const frameHeight = 260;
    const borderRadius = 38;

    ctx.save();
    // Inner white background for frame
    ctx.beginPath();
    ctx.roundRect(frameX, frameY, frameWidth, frameHeight, borderRadius);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Clip to rounded square for user photo
    ctx.clip();

    if (userImage) {
      ctx.save();
      // Center of user frame
      const centerX = frameX + frameWidth / 2;
      const centerY = frameY + frameHeight / 2;

      ctx.translate(centerX + offsetX, centerY + offsetY);
      ctx.scale(zoom, zoom);

      // Draw image centered
      const imgW = userImage.width;
      const imgH = userImage.height;
      const aspect = imgW / imgH;

      let drawW = frameWidth;
      let drawH = frameHeight;
      if (aspect > 1) {
        drawW = frameHeight * aspect;
      } else {
        drawH = frameWidth / aspect;
      }

      ctx.drawImage(userImage, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();
    }
    ctx.restore();

    // Draw Frame Thick Orange Border OVER the image
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(frameX, frameY, frameWidth, frameHeight, borderRadius);
    ctx.lineWidth = 9;
    ctx.strokeStyle = '#F37021';
    ctx.stroke();
    ctx.restore();

  }, [fullName, jobTitle, userImage, zoom, offsetX, offsetY, customBgImage]);

  // Download Ticket PNG
  const handleDownloadTicket = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dataUrl = canvas.toDataURL('image/png', 1.0);
    const link = document.createElement('a');
    link.download = `HSE_Event_Ticket_${fullName.replace(/\s+/g, '_')}.png`;
    link.href = dataUrl;
    link.click();
  };

  // Copy Post Text
  const handleCopyPost = () => {
    navigator.clipboard.writeText(linkedInPostText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  // Open LinkedIn Share
  const handleOpenLinkedIn = () => {
    handleCopyPost();
    window.open('https://www.linkedin.com/feed/', '_blank');
  };

  return (
    <div className="min-h-screen bg-[#111317] text-gray-100 font-sans selection:bg-[#F37021] selection:text-white pb-16">
      
      {/* Top Header Navbar */}
      <header className="sticky top-0 z-50 bg-[#181A20]/90 backdrop-blur-md border-b border-gray-800 px-4 lg:px-8 py-3.5 shadow-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F37021] to-[#d85309] p-0.5 flex items-center justify-center shadow-lg shadow-[#F37021]/20">
              <div className="w-full h-full bg-[#121418] rounded-[10px] flex items-center justify-center font-black text-white text-lg tracking-wider">
                ES<span className="text-[#F37021]">M</span>E
              </div>
            </div>
            <div>
              <h1 className="font-extrabold text-white text-base leading-tight tracking-wide flex items-center gap-2">
                ESME Suez Student Chapter
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] bg-[#F37021]/20 text-[#F37021] border border-[#F37021]/30 rounded-full font-mono">
                  #WE_CREATE_WE_LEAD
                </span>
              </h1>
              <p className="text-xs text-gray-400 font-medium">HSE Event Official Ticket Generator</p>
            </div>
          </div>

          {/* Action Header Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleDownloadTicket}
              className="flex items-center gap-2 bg-[#F37021] hover:bg-[#e05f10] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-[#F37021]/30 transition-all duration-200 active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">تحميل التذكرة</span>
              <span className="sm:hidden">تحميل</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 lg:px-8 pt-6">
        
        {/* Banner Announcement */}
        <div className="bg-gradient-to-r from-[#F37021]/20 via-[#1F242D] to-[#181A20] border border-[#F37021]/30 rounded-2xl p-4 mb-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-[#F37021] text-white shadow-md">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#F37021] uppercase tracking-wider">A New Experience. A Safer Perspective.</span>
                <span className="text-[10px] bg-red-500/20 text-red-300 border border-red-500/30 px-2 py-0.5 rounded-full font-mono">
                  Event Confirmed
                </span>
              </div>
              <h2 className="text-lg font-bold text-white mt-0.5">
                تأكيد حضور فعاليات HSE Event – جامعة السويس
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-300 border-t md:border-t-0 md:border-r border-gray-700/60 pt-3 md:pt-0 pr-0 md:pr-6">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#F37021]" />
              <span>Idea Space – Suez University</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#F37021]" />
              <span>Monday, 7 Dec 2026</span>
            </div>
          </div>
        </div>

        {/* Top Ticket Canvas Preview Section */}
        <div className="bg-[#181A20] border border-gray-800 rounded-2xl p-4 lg:p-6 mb-8 shadow-2xl relative overflow-hidden">
          
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F37021] animate-ping" />
              <h3 className="font-bold text-gray-200 text-sm sm:text-base flex items-center gap-2">
                معاينة التذكرة المباشرة (Live High-Res Canvas 1280x569)
              </h3>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span className="hidden md:inline bg-gray-800 px-2.5 py-1 rounded-lg border border-gray-700">
                التاريخ المعروض على التذكرة: Tuesday, 7 Dec
              </span>
            </div>
          </div>

          {/* HTML5 Canvas Component */}
          <div className="w-full overflow-hidden rounded-xl bg-black border border-gray-800 shadow-2xl relative group">
            <canvas 
              ref={canvasRef} 
              className="w-full h-auto object-contain block mx-auto rounded-xl"
            />

            {/* Quick Hover Download Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-xs">
              <button
                onClick={handleDownloadTicket}
                className="bg-[#F37021] hover:bg-[#e05f10] text-white font-bold px-6 py-3 rounded-xl shadow-2xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all"
              >
                <Download className="w-5 h-5" />
                تحميل التذكرة فائقة الجودة (PNG)
              </button>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-2 text-center">
            * يمكنك تعديل موقع صورتك واسمك أدناه وسيتم تحديث التذكرة فوراً أعلاه
          </p>
        </div>

        {/* Tab Navigation: Customize Ticket OR Get LinkedIn Post */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controls Column (8 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Control Panel Box */}
            <div className="bg-[#181A20] border border-gray-800 rounded-2xl p-6 shadow-xl">
              
              <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-5">
                <h3 className="text-lg font-bold text-white flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#F37021]/20 text-[#F37021] flex items-center justify-center">
                    1
                  </div>
                  بياناتك الشخصية وصورتك
                </h3>
                <span className="text-xs text-gray-400 font-mono">Personalize Ticket</span>
              </div>

              <div className="space-y-4">
                
                {/* Full Name Input */}
                <div>
                  <label className="block text-xs font-bold text-gray-300 mb-1.5">
                    الاسم الكامل (سيظهر أسفل كلمة HSE | EVENT)
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="أدخل اسمك الثلاثي أو بالإنجليزية..."
                    className="w-full bg-[#111317] border border-gray-700 focus:border-[#F37021] rounded-xl px-4 py-3 text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#F37021]/30 transition-all"
                  />
                </div>

                {/* Optional Job / Department Title */}
                <div>
                  <label className="block text-xs font-bold text-gray-300 mb-1.5">
                    التخصص / الكلية / المسمى الوظيفي (اختياري)
                  </label>
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="مثال: Materials Engineering Student"
                    className="w-full bg-[#111317] border border-gray-700 focus:border-[#F37021] rounded-xl px-4 py-3 text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#F37021]/30 transition-all"
                  />
                </div>

                {/* Upload Custom Image */}
                <div>
                  <label className="block text-xs font-bold text-gray-300 mb-1.5">
                    رفع صورتك الشخصية (Upload Personal Photo)
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 bg-[#222630] hover:bg-[#2c313e] border border-dashed border-gray-600 hover:border-[#F37021] text-gray-200 px-4 py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all group"
                    >
                      <Upload className="w-4 h-4 text-[#F37021] group-hover:scale-110 transition-transform" />
                      اختر صورة من جهازك
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Photo Alignment Controls */}
                <div className="bg-[#111317] border border-gray-800 rounded-xl p-4 mt-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-gray-300">
                    <span className="flex items-center gap-1.5">
                      <Move className="w-4 h-4 text-[#F37021]" />
                      ضبط حجم وموقع الصورة داخل الإطار البرتقالي
                    </span>
                    <button 
                      onClick={() => { setZoom(1); setOffsetX(0); setOffsetY(0); }}
                      className="text-gray-400 hover:text-white flex items-center gap-1 text-[11px]"
                    >
                      <RefreshCw className="w-3 h-3" /> إعادة ضبط
                    </button>
                  </div>

                  {/* Zoom Slider */}
                  <div>
                    <div className="flex justify-between text-[11px] text-gray-400 mb-1">
                      <span>التقريب (Zoom)</span>
                      <span className="font-mono text-[#F37021]">{zoom.toFixed(2)}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="3"
                      step="0.05"
                      value={zoom}
                      onChange={(e) => setZoom(parseFloat(e.target.value))}
                      className="w-full accent-[#F37021] bg-gray-700 h-1.5 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  {/* X Offset Slider */}
                  <div>
                    <div className="flex justify-between text-[11px] text-gray-400 mb-1">
                      <span>إزاحة أفقيًا (Horizontal Position)</span>
                      <span className="font-mono">{offsetX}px</span>
                    </div>
                    <input
                      type="range"
                      min="-150"
                      max="150"
                      step="2"
                      value={offsetX}
                      onChange={(e) => setOffsetX(parseInt(e.target.value))}
                      className="w-full accent-[#F37021] bg-gray-700 h-1.5 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  {/* Y Offset Slider */}
                  <div>
                    <div className="flex justify-between text-[11px] text-gray-400 mb-1">
                      <span>إزاحة رأسيًا (Vertical Position)</span>
                      <span className="font-mono">{offsetY}px</span>
                    </div>
                    <input
                      type="range"
                      min="-150"
                      max="150"
                      step="2"
                      value={offsetY}
                      onChange={(e) => setOffsetY(parseInt(e.target.value))}
                      className="w-full accent-[#F37021] bg-gray-700 h-1.5 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                {/* Optional Custom Background Image override */}
                <div className="pt-2 border-t border-gray-800">
                  <button
                    onClick={() => bgInputRef.current?.click()}
                    className="text-xs text-gray-400 hover:text-[#F37021] flex items-center gap-1.5 transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    هل تملك خلفية قالب التذكرة الأصلي كصورة؟ (اختر ملف لاستبدال الخلفية)
                  </button>
                  <input
                    ref={bgInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleBgUpload}
                    className="hidden"
                  />
                  {customBgImage && (
                    <button 
                      onClick={() => setCustomBgImage(null)}
                      className="text-[11px] text-red-400 underline ml-2"
                    >
                      إلغاء واستعادة القالب المبرمج
                    </button>
                  )}
                </div>

              </div>

            </div>

          </div>

          {/* LinkedIn Share Column (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#181A20] border border-gray-800 rounded-2xl p-6 shadow-xl relative">
              
              <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#0077B5]/20 text-[#0077B5] flex items-center justify-center font-bold">
                    in
                  </div>
                  نص بوست LinkedIn الجاهز
                </h3>
                <span className="text-xs text-[#0077B5] font-mono">LinkedIn Caption</span>
              </div>

              <p className="text-xs text-gray-400 mb-3">
                قم بنسخ النص أدناه ونشره مع التذكرة التي قمت بتحميلها على حسابك في LinkedIn:
              </p>

              {/* Text Box */}
              <div className="relative">
                <textarea
                  readOnly
                  rows={12}
                  value={linkedInPostText}
                  className="w-full bg-[#111317] border border-gray-800 rounded-xl p-3.5 text-xs text-gray-300 font-mono leading-relaxed resize-none focus:outline-none"
                />

                <button
                  onClick={handleCopyPost}
                  className="absolute top-3 left-3 bg-[#252934] hover:bg-[#F37021] text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span>تم النسخ!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>نسخ النص</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Direct Button Actions */}
              <div className="mt-4 space-y-2.5">
                <button
                  onClick={handleOpenLinkedIn}
                  className="w-full bg-[#0077B5] hover:bg-[#005E8E] text-white font-bold py-3 px-4 rounded-xl text-sm shadow-lg shadow-[#0077B5]/20 flex items-center justify-center gap-2 transition-all"
                >
                  <Share2 className="w-4 h-4" />
                  نسخ النص وفتح LinkedIn للنشر الآن
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={handleDownloadTicket}
                  className="w-full bg-[#222630] hover:bg-[#2a303d] text-white font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 border border-gray-700 transition-all"
                >
                  <Download className="w-3.5 h-3.5 text-[#F37021]" />
                  تأكد من تحميل صورة التذكرة أولاً
                </button>
              </div>

            </div>

            {/* Event Highlights & Info Card */}
            <div className="bg-[#181A20] border border-gray-800 rounded-2xl p-5 text-xs space-y-3">
              <div className="flex items-center gap-2 text-[#F37021] font-bold text-sm">
                <ShieldCheck className="w-4 h-4" />
                عن الفعالية: HSE Event 2026
              </div>
              <p className="text-gray-400 leading-relaxed">
                Health, Safety, and Environment (HSE) are essential pillars of responsible engineering. Hosted by <strong className="text-gray-200">ESME Suez Student Chapter</strong> at Suez University.
              </p>
              <div className="pt-2 border-t border-gray-800 flex items-center justify-between text-gray-500 text-[11px]">
                <span>📍 Idea Space - Suez University</span>
                <span>📅 7 Dec 2026</span>
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-800 pt-8 pb-6 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-black text-white text-sm">ESME</span>
            <span>Egyptian Society of Materials Engineers - Suez Student Chapter</span>
          </div>
          <p className="font-mono text-[#F37021]">#WE_CREATE_WE_LEAD</p>
        </div>
      </footer>

    </div>
  );
}