"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000); // Corresponds to the video length, adjust if needed

    // Fade in the main content after the preloader is hidden
    if (!loading) {
      document.querySelector('.main-content')?.classList.add('visible');
    }

    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <div className={cn("preloader", !loading && "hidden")}>
      <video autoPlay muted playsInline>
        <source
          src="https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Fpreloader.mp4?alt=media&token=93c12782-5183-4be9-8f34-f968ca7994c3"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
