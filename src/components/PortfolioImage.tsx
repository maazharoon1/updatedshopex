import { AdvancedImage } from "@cloudinary/react";
import type { ComponentProps } from "react";

export function PortfolioImage({ cldImg, ...props }: ComponentProps<typeof AdvancedImage>) {
  const src = cldImg.toURL();
  if (src.startsWith("/portfolio/")) {
    const { alt, className, decoding, loading, onLoad, onError, style, width, height } = props;
    return <img {...{ src, alt, className, decoding, loading, onLoad, onError, style, width, height }} />;
  }
  return <AdvancedImage cldImg={cldImg} {...props} />;
}
