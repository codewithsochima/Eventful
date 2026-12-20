
import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";

interface EventImageProps {
  src: string;
  alt: string;
}

export default function EventImage({ src, alt }: EventImageProps) {
  const [failed, setFailed] = useState(!src?.trim());

  useEffect(() => {
    setFailed(!src?.trim());
  }, [src]);

  return (
    <div className="ed-img">
      {failed ? (
        <div className="ed-img__fallback" role="img" aria-label={alt || "Event image unavailable"}>
          <CalendarDays size={28} aria-hidden="true" />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
