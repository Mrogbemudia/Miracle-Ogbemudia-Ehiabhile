import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function MessageBar() {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const hero = document.getElementById("home");
    if (pathname !== "/" || !hero) {
      setPastHero(true);
      return;
    }

    setPastHero(false);
    const observer = new IntersectionObserver(([entry]) => {
      setPastHero(entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const form = document.getElementById("contact-form");
    if (!form) {
      setFormVisible(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setFormVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, [pathname]);

  if (!pastHero || formVisible) {
    return null;
  }

  return (
    <Link className="message-bar" to="/contact#contact-form">
      Message me
    </Link>
  );
}

export default MessageBar;
