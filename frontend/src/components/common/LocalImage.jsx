
import { useEffect, useRef } from "react";

export default function LocalImage({
  file,
  alt,
  className,
}) {
  const imageRef = useRef(null);

  useEffect(() => {
    const image = imageRef.current;

    if (!file || !image) return;

    const url = URL.createObjectURL(file);

    image.src = url;

    return () => {
      image.removeAttribute("src");
      URL.revokeObjectURL(url);
    };
  }, [file]);

  if (!file) return null;

  return (
    <img
      ref={imageRef}
      alt={alt}
      className={className}
    />
  );
}
