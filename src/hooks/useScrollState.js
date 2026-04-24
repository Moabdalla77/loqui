import { useEffect, useState } from "react";

function getInitialViewportWidth() {
  if (typeof window === "undefined") {
    return 1200;
  }

  return window.innerWidth;
}

export default function useScrollState() {
  const [scrollState, setScrollState] = useState({
    isTopBarFixed: false,
    showBackToTop: false,
  });
  const [viewportWidth, setViewportWidth] = useState(getInitialViewportWidth);

  useEffect(() => {
    const handleScroll = () => {
      const currentOffset = window.scrollY || window.pageYOffset;

      setScrollState({
        isTopBarFixed: currentOffset > 700,
        showBackToTop: currentOffset > 700,
      });
    };

    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    handleScroll();
    handleResize();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return {
    ...scrollState,
    viewportWidth,
  };
}
