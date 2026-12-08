import { useEffect, useRef, useState } from "react";

export default function SmartImage({
  src,
  alt = "",
  width,
  height,
  className = "",
  objectPosition = "center",
  loading = "lazy",
  fallbackEmoji = "🎓",
  onLoadCallback,
  ...props
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gold-gradient text-white ${className}`}
      >
        <span className="text-4xl">{fallbackEmoji}</span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      onLoad={() => {
        setLoaded(true);
        if (onLoadCallback) onLoadCallback();
      }}
      onError={() => {
        setLoaded(true);
        setFailed(true);
      }}
      style={{
        objectPosition,
        opacity: loaded ? 1 : 0.92,
        transition: "opacity 0.35s ease",
      }}
      className={`object-cover ${className}`}
      {...props}
    />
  );
}
