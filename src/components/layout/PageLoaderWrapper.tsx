"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import SiteLoader from "./SiteLoader";

const SESSION_KEY = "aashish_portfolio_booted_v2";

export default function PageLoaderWrapper({
  children
}: {
  children: React.ReactNode;
}) {
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    const alreadyBooted = sessionStorage.getItem(SESSION_KEY);
    if (alreadyBooted) return;

    const frame = requestAnimationFrame(() => setShowLoader(true));
    const timer = setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "1");
      setShowLoader(false);
    }, 1250);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <AnimatePresence>{showLoader && <SiteLoader />}</AnimatePresence>
      {children}
    </>
  );
}
