import { useEffect, useRef, useState } from "react";
import { Compass, Globe, Info, Maximize2, Minimize2 } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import type { PanoramaAsset } from "../../services/types";
import KasaysaiLogo from "../brand/KasaysaiLogo";
import FallbackPanoramaCanvas from "../three/FallbackPanoramaCanvas";

interface PanoramaViewerProps {
  panorama: PanoramaAsset;
}

function PanoramaViewer({ panorama }: PanoramaViewerProps) {
  const { language, pick } = useLanguage();
  const embedUrl = panorama.panoCoolUrl[language]?.trim();
  const frameWrapperRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(document.fullscreenElement === frameWrapperRef.current);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const handleToggleFullscreen = async () => {
    const el = frameWrapperRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement === el) {
        await document.exitFullscreen();
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      }
    } catch {
      // Gracefully ignore if browser blocks fullscreen
    }
  };

  return (
    <div className="ks-card rounded-2xl p-4 sm:p-5 space-y-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h4 className="font-display text-lg font-bold text-[#4C2C17] leading-snug">
            {pick(panorama.title)}
          </h4>
          <p className="text-xs text-[#4C2C17]/70 mt-1 leading-relaxed">
            {pick(panorama.caption)}
          </p>
        </div>
        <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#4A8CB0]/15 text-[#016180] px-3 py-1 text-[11px] font-bold">
          <Globe size={13} />
          <span>{language === "fil" ? "Eksena: FIL" : "Scene: EN"}</span>
        </span>
      </div>

      {embedUrl ? (
        <div
          ref={frameWrapperRef}
          className={`relative w-full overflow-hidden bg-[#1C120C] ${
            isFullscreen
              ? "h-screen rounded-none border-0"
              : "rounded-2xl border border-[#4C2C17]/15 shadow-md"
          }`}
          style={isFullscreen ? undefined : { paddingTop: "56.25%" }}
        >
          <iframe
            key={`${panorama.id}-${language}`}
            loading="lazy"
            src={embedUrl}
            title={pick(panorama.title)}
            className="absolute inset-0 w-full h-full border-0"
            allow="autoplay; xr-spatial-tracking; accelerometer; gyroscope"
          />

          {/* Branded top-left KASAYSAI 360° badge — persists in fullscreen */}
          <div
            className="pointer-events-none absolute top-0 left-0 z-10 min-w-[184px] h-[52px] px-3.5 rounded-br-2xl flex items-center gap-2.5 border-r border-b border-[#E3B261]/30 shadow-md"
            style={{
              background: "linear-gradient(135deg, #2A160B 0%, #4C2C17 100%)",
            }}
          >
            <KasaysaiLogo variant="dark" size="sm" />
            <span className="rounded-full bg-[#E3B261]/20 border border-[#E3B261]/40 px-2 py-0.5 text-[10px] font-mono font-bold text-[#E3B261]">
              360°
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            className={`absolute right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#2A160B]/88 backdrop-blur-xs border border-[#E3B261]/35 text-[#F8EDE5] px-3.5 py-1.5 text-xs font-semibold hover:bg-[#016180] hover:border-[#016180] shadow-md transition cursor-pointer ${
              isFullscreen ? "bottom-20 sm:bottom-3" : "bottom-3"
            }`}
          >
            {isFullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            <span>
              {isFullscreen
                ? language === "fil"
                  ? "Lumabas sa Fullscreen"
                  : "Exit Fullscreen"
                : language === "fil"
                  ? "Buong Screen"
                  : "Fullscreen 360°"}
            </span>
          </button>
        </div>
      ) : (
        <FallbackPanoramaCanvas
          themePreset={panorama.themePreset}
          hotspots={panorama.hotspots}
        />
      )}

      {/* Historical Reconstruction Disclaimer & How to Explore Note */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
        <div className="rounded-xl bg-[#FDF9F6] border border-[#8C5C47]/18 px-3.5 py-3 flex items-start gap-2.5">
          <Info size={15} className="text-[#8C5C47] shrink-0 mt-0.5" />
          <p className="text-xs text-[#3B2112]/82 leading-relaxed">
            <strong className="font-bold text-[#4C2C17]">
              {language === "fil"
                ? "Paunawa sa Historical Reconstruction: "
                : "Historical Reconstruction Disclaimer: "}
            </strong>
            {language === "fil"
              ? "Ang 360° environment na ito ay isang historical reconstruction sa tulong ng Artificial Intelligence (AI) para sa layuning pang-edukasyon. Nakabatay ito sa mga makasaysayang sanggunian at kagamitang pampagkatuto. Hindi ito tunay na litrato o eksaktong reproduksiyon ng aktuwal na makasaysayang lugar."
              : "This 360° environment is an AI-assisted historical reconstruction created for educational purposes. It is based on available historical references and learning materials. It is not an authentic photograph or an exact reproduction of the actual historical setting."}
          </p>
        </div>

        <div className="rounded-xl bg-[#016180]/[0.05] border border-[#016180]/15 px-3.5 py-3 flex items-start gap-2.5">
          <Compass size={15} className="text-[#016180] shrink-0 mt-0.5" />
          <p className="text-xs text-[#3B2112]/82 leading-relaxed">
            <strong className="font-bold text-[#016180]">
              {language === "fil" ? "Paano Maggalugad: " : "How to Explore: "}
            </strong>
            {language === "fil"
              ? "Igalaw o i-swipe ang iyong screen upang masuri ang buong kapaligiran. I-click o i-tap ang mga tuldok (hotspots) upang lumabas at mabasa ang mga paglalarawan tungkol sa mahahalagang katangian at elemento ng kabihasnang iyong ginagalugad."
              : "Look around and explore the full 360° environment by dragging or swiping across your screen. Click or tap the interactive hotspot dots to reveal and read descriptions about the important historical features and elements of the civilization you are exploring."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default PanoramaViewer;
