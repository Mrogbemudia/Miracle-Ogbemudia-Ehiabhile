import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { Link, useLocation } from "react-router-dom";

const sections = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Work", id: "projects" },
];

function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  const scrollProgress = useMotionValue(0);
  const springProgress = useSpring(scrollProgress, {
    stiffness: 110,
    damping: 30,
    mass: 0.2,
  });
  const displayedProgress = reducedMotion ? scrollProgress : springProgress;

  useEffect(() => {
    let frame = 0;

    function updateProgress() {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      frame = window.requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        scrollProgress.set(
          scrollableHeight > 0
            ? window.scrollY / scrollableHeight
            : 0,
        );
        frame = 0;
      });
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [scrollProgress]);

  useEffect(() => {
    setMenuOpen(false);

    if (pathname !== "/") {
      setActiveSection(pathname.slice(1));
      return;
    }

    const targets = sections
      .map(({ id }) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          )[0];

        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <nav className="floating-nav" aria-label="Main navigation">
          <motion.div
            aria-hidden="true"
            className="nav-progress"
            style={{ scaleX: displayedProgress }}
          />
          <Link
            className="site-name"
            to="/"
            onClick={() => setMenuOpen(false)}
          >
            Miracle Ogbemudia
          </Link>
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            Menu
          </button>
          <ul
            className={`site-nav-links${menuOpen ? " is-open" : ""}`}
            id="primary-menu"
          >
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`/#${section.id}`}
                  aria-current={
                    pathname === "/" && activeSection === section.id
                      ? "location"
                      : undefined
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {pathname === "/" && activeSection === section.id && (
                    <motion.span
                      aria-hidden="true"
                      className="nav-active-indicator"
                      layoutId="active-nav-indicator"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 32 }
                      }
                    />
                  )}
                  {section.name}
                </a>
              </li>
            ))}
            <li>
              <Link
                to="/contact"
                aria-current={pathname === "/contact" ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {pathname === "/contact" && (
                  <motion.span
                    aria-hidden="true"
                    className="nav-active-indicator"
                    layoutId="active-nav-indicator"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 32 }
                    }
                  />
                )}
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default SiteNav;
