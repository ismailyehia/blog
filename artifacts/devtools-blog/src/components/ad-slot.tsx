import React, { useEffect } from "react";
import { cn } from "@/lib/utils";

interface AdSlotProps {
  type: "top" | "sidebar" | "mobile" | "in-content" | "bottom";
  format?: "display" | "in-article" | "multiplex" | "video";
  className?: string;
  slotId?: string;
}

export function AdSlot({ type, format = "display", className, slotId }: AdSlotProps) {
  const dimensions = {
    top: "w-full max-w-[728px] min-h-[90px]",
    sidebar: "w-[300px] min-h-[250px]",
    mobile: "w-[320px] min-h-[100px]",
    "in-content": "w-full max-w-[728px] min-h-[120px]",
    bottom: "w-full max-w-[728px] min-h-[250px]"
  };

  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      // AdSense script handles auto ads silently
    }
  }, []);

  // Configure AdSense attributes according to ad format for maximum RPM / revenue
  const adAttributes: Record<string, string> = {
    "data-ad-client": "ca-pub-4237776629076110"
  };

  if (slotId) {
    adAttributes["data-ad-slot"] = slotId;
  } else {
    if (format === "in-article") {
      adAttributes["data-ad-format"] = "fluid";
      adAttributes["data-ad-layout"] = "in-article";
    } else if (format === "multiplex" || format === "video") {
      adAttributes["data-ad-format"] = "autorelaxed";
      adAttributes["data-matched-content-ui-type"] = "image_card_stacked";
    } else {
      adAttributes["data-ad-format"] = "auto";
      adAttributes["data-full-width-responsive"] = "true";
    }
  }

  return (
    <div 
      className={cn(
        "flex flex-col items-center justify-center bg-muted/20 border border-dashed border-border/30 rounded-lg overflow-hidden mx-auto my-6 relative min-h-[90px]",
        dimensions[type],
        className
      )}
    >
      <ins
        className="adsbygoogle"
        style={{ display: "block", width: "100%", height: "100%" }}
        {...adAttributes}
      />
    </div>
  );
}


