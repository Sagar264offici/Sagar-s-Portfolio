import { useEffect, useRef } from "react";

interface IntroVideoInkProps {
  src: string;
  label: string;
  playbackRate: number;
  onComplete: () => void;
}

export function IntroVideoInk({ src, label, playbackRate, onComplete }: IntroVideoInkProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const completed = useRef(false);
  const finish = () => { if (!completed.current) { completed.current = true; onComplete(); } };

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let frame = 0;
    let lastTime = -1;
    let lastPaint = -Infinity;

    // The reference video has a dark baked-in background. Use luminance
    // as an alpha matte so the live portfolio shows through the lettering.
    const draw = (now: number) => {
      if (now - lastPaint >= 40 && video.readyState >= 2 && video.currentTime !== lastTime) {
        lastPaint = now;
        lastTime = video.currentTime;
        const width = Math.min(960, Math.max(480, video.videoWidth || 640));
        const height = Math.round(width * 9 / 16);
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(video, 0, 0, width, height);
        const image = ctx.getImageData(0, 0, width, height);
        const pixels = image.data;
        for (let i = 0; i < pixels.length; i += 4) {
          const luma = (pixels[i] * 54 + pixels[i + 1] * 183 + pixels[i + 2] * 19) / 256;
          pixels[i] = 245;
          pixels[i + 1] = 238;
          pixels[i + 2] = 224;
          const alpha = Math.max(0, Math.min(1, (luma - 55) / 105));
          pixels[i + 3] = Math.round(255 * alpha * alpha * (3 - 2 * alpha));
        }
        ctx.putImageData(image, 0, 0);
      }
      if (!video.ended) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [src]);

  return (
    <div className="l-ink" role="img" aria-label={label}>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        playsInline
        aria-hidden="true"
        onLoadedMetadata={(event) => {
          event.currentTarget.playbackRate = playbackRate;
        }}
        onEnded={finish}
        onError={finish}
      />
      <canvas ref={canvasRef} width={640} height={360} aria-hidden="true" />
    </div>
  );
}
