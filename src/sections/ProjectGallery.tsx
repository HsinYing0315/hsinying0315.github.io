import { useEffect, useRef, useState, type ReactNode } from "react";

type Photo = {
  src: string;
  title: string;
  alt: string;
  height?: number;
  mask?: string;
  video?: {
    src: string;
    description: string;
    duration: string;
    previewOnView?: boolean;
  };
};

type GalleryProps = {
  images: Photo[];
  width: number;
  height: number;
  children?: ReactNode;
};

function VideoPreview({ src }: { src: string }) {
  const preview = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = preview.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.6) return;
        observer.disconnect();
        video.src = src;
        // Keep the poster and play button usable if autoplay is blocked.
        video.play().catch(() => setPlaying(false));
      },
      { threshold: 0.6 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={preview}
      className="video-preview"
      aria-hidden="true"
      muted
      playsInline
      style={{ opacity: playing ? 1 : 0 }}
      onPlaying={() => setPlaying(true)}
      onEnded={() => setPlaying(false)}
      onError={() => setPlaying(false)}
    />
  );
}

function ProjectImage({
  photo,
  width,
  height,
}: {
  photo: Photo;
  width: number;
  height: number;
}) {
  return (
    <span className="project-image">
      <img
        src={photo.src}
        alt={photo.alt}
        width={width}
        height={photo.height ?? height}
        loading="lazy"
      />
      {photo.mask && (
        <span
          className="annotation"
          aria-hidden="true"
          style={{ maskImage: `url("${photo.mask}")` }}
        />
      )}
      {photo.video?.previewOnView && <VideoPreview src={photo.video.src} />}
      {photo.video && (
        <span className="video-badge" aria-hidden="true">
          <svg width="11" height="12" viewBox="0 0 11 12">
            <path d="M1 1 10 6 1 11Z" fill="currentColor" />
          </svg>
          {photo.video.duration}
        </span>
      )}
    </span>
  );
}

export default function ProjectGallery({
  images,
  width,
  height,
  children,
}: GalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Photo | null>(null);
  const isTrio = images.length === 3;
  const viewerHeight = selected?.height ?? height;

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  return (
    <figure className="project-gallery">
      <div className={`gallery-shots ${isTrio ? "photo-trio" : "photo-pair"}`}>
        {images.map((photo) => (
          <button
            type="button"
            key={photo.title}
            onClick={() => setSelected(photo)}
            aria-haspopup="dialog"
            aria-label={
              photo.video
                ? `Play ${photo.title} (${photo.video.duration})`
                : `Enlarge ${photo.title}`
            }
          >
            <ProjectImage photo={photo} width={width} height={height} />
            {isTrio && photo.title}
          </button>
        ))}
      </div>
      {children && <figcaption>{children}</figcaption>}
      <dialog
        ref={dialog}
        className="project-viewer"
        style={{
          width: `min(${width}px, 92vw, (100dvh - 100px) * ${width} / ${viewerHeight})`,
        }}
        aria-label={selected?.title}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <form method="dialog">
          <span>{selected?.title}</span>
          <button>
            Close <span aria-hidden="true">×</span>
          </button>
        </form>
        {selected &&
          (selected.video ? (
            <video
              src={selected.video.src}
              poster={selected.src}
              aria-label={selected.video.description}
              controls
              muted
              autoPlay
              playsInline
              width={width}
              height={viewerHeight}
            />
          ) : (
            <ProjectImage photo={selected} width={width} height={height} />
          ))}
      </dialog>
    </figure>
  );
}
