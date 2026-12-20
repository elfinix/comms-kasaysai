import { Globe, Maximize2 } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import type { PanoramaAsset } from "../../services/types";
import FallbackPanoramaCanvas from "../three/FallbackPanoramaCanvas";

interface PanoramaViewerProps {
  panorama: PanoramaAsset;
}

function PanoramaViewer({ panorama }: PanoramaViewerProps) {
  const { language, pick } = useLanguage();
  const embedUrl = panorama.panoCoolUrl[language]?.trim();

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
        <div className="relative rounded-2xl overflow-hidden border border-[#4C2C17]/15 bg-black">
          <iframe
            key={`${panorama.id}-${language}`}
            src={embedUrl}
            title={pick(panorama.title)}
            className="w-full h-[340px] sm:h-[420px]"
            allow="fullscreen; accelerometer; gyroscope"
            allowFullScreen
          />
          <a
            href={embedUrl}
            target="_blank"
            rel="noreferrer"
            className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg bg-[#016180]/90 text-[#F8EDE5] px-2.5 py-1.5 text-xs font-semibold hover:bg-[#016180]"
          >
            <Maximize2 size={13} />
            <span>Pano.cool</span>
          </a>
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
