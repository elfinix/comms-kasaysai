import { useEffect, useRef, useState } from "react";
import { Globe, Maximize2, Minimize2 } from "lucide-react";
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
    <div className="ks-card rounded-2xl p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-display text-lg font-bold text-[#4C2C17]">
            {pick(panorama.title)}
          </h4>
          <p className="text-xs text-[#4C2C17]/70 mt-0.5">
            {pick(panorama.caption)}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4A8CB0]/15 text-[#016180] px-3 py-1 text-[11px] font-bold">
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
            className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#2A160B]/88 backdrop-blur-xs border border-[#E3B261]/35 text-[#F8EDE5] px-3.5 py-1.5 text-xs font-semibold hover:bg-[#016180] hover:border-[#016180] shadow-md transition cursor-pointer"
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
    </div>
  );
}

export default PanoramaViewer;
