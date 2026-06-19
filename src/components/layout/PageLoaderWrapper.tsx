"use client";

import { useEffect, useState } from "react";
import SiteLoader from "./SiteLoader";

export default function PageLoaderWrapper({
  children
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Prevent hydration mismatch
  if (!mounted) {
    return null;
  }

  if (loading) {
    return <SiteLoader onComplete={() => setLoading(false)} />;
  }

  return <>{children}</>;
}
