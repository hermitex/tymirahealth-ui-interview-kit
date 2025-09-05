"use client";

import Image, { StaticImageData } from "next/image";
import React from "react";

export type ImageContainerProps = {
  containerClassName?: string;
  imageClassName?: string;
  src: string | StaticImageData;
  alt: string;
};

export default function ImageContainer({
  containerClassName,
  imageClassName,
  src,
  alt,
}: ImageContainerProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  const [containerDimensions, setContainerDimensions] = React.useState<{
    width: number;
    height: number;
  }>({ width: 400, height: 400 });

  React.useEffect(() => {
    if (containerRef.current) {
      const { width, height } = containerRef.current.getBoundingClientRect();
      setContainerDimensions({ width, height });
    }
  }, [containerRef]);

  return (
    <div ref={containerRef} className={containerClassName}>
      <Image
        src={src}
        alt={alt}
        className={imageClassName}
        width={containerDimensions.width}
        height={containerDimensions.height}
      />
    </div>
  );
}
