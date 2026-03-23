import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return; // allow in-page scroll (#about etc)

    window.scrollTo({
      top: 0,
      behavior: "instant", // change to "smooth" if you want
    });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;