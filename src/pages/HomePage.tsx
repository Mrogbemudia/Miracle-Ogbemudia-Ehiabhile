import profileImage from "../../html/assets/lmg/Image.png";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import HeroNetwork from "../components/HeroNetwork";
import ToolTicker from "../components/ToolTicker";

type Project = {
  category: string;
  name: string;
  description: string;
  liveUrl: string;
  screenshot?: string;
  stack?: string;
  features?: string[];
  sourceUrl?: string;
};

const skillGroups = [
  {
    name: "Core Web",
    skills: ["HTML5", "CSS3", "Web Accessibility"],
  },
  {
    name: "Languages & Frontend",
    skills: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "React Routing",
      "Next.js",
    ],
  },
  {
    name: "Backend & APIs",
    skills: [
      "Node.js",
      "Express.js",
      "Nest.js",
      "REST APIs",
      "Authentication & Security",
      "Testing",
    ],
  },
  {
    name: "Database",
    skills: ["SQL", "PostgreSQL", "MySQL"],
  },
  {
    name: "Tools & Deployment",
    skills: ["Git", "GitHub"],
  },
];

const featuredProject: Project = {
  category: "Automotive care",
  name: "Kaza",
  description:
    "Get clear quotes, approve work before it moves ahead, and find trusted repair professionals and verified spare parts.",
  liveUrl: "https://autocare-frontend-phi.vercel.app",
  screenshot: "/projects/kaza.png",
};

const liveProjects: Project[] = [
  {
    category: "Web Application",
    name: "Medicare",
    description:
      "A healthcare-focused web application available to explore in its live deployment.",
    liveUrl: "https://medicare-omega-self.vercel.app",
  },
];

const archivedProjects: Project[] = [
  {
    category: "Web Application",
    name: "Modern E-Commerce UI",
    description:
      "A responsive online store interface featuring dynamic product filtering, cart management, and fluid grid layouts across mobile and desktop displays.",
    liveUrl: "https://github.com/Mrogbemudia/Lab-Website.py",
    sourceUrl: "https://github.com/Mrogbemudia/Lab-Website.py",
    stack: "HTML5, Modern CSS (Flexbox & Grid), JavaScript",
    features: [
      "Mobile-first responsive layout",
      "Accessible interactive UI components",
    ],
  },
  {
    category: "UI Component Design",
    name: "Interactive Analytics Dashboard",
    description:
      "A real-time data visualizer component designed using modern CSS techniques to organize complex data into structured, clean layouts.",
    liveUrl: "https://github.com/Mrogbemudia/myProject",
    sourceUrl: "https://github.com/Mrogbemudia/myProject",
    stack: "HTML5, CSS Variables, Flexbox, Charting Library",
    features: [
      "Customizable CSS theme variables",
      "Fully responsive grid arrangement",
    ],
  },
  {
    category: "Personal Branding",
    name: "Personal Portfolio Site",
    description:
      "A fast, semantic, and fully accessible portfolio website built to showcase web projects, skills, and a personal developer profile.",
    liveUrl: "https://github.com/Mrogbemudia/save-address",
    sourceUrl: "https://github.com/Mrogbemudia/save-address",
    stack: "HTML5, Modern CSS3",
    features: [
      "Semantic, accessible page structure",
      "Responsive layouts for every screen",
    ],
  },
];

const heroContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.08, staggerChildren: 0.1 },
  },
};

const heroContentVariants: Variants = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.1, staggerChildren: 0.08 },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: "easeOut" },
  },
};

type MagneticLinkProps = {
  children: string;
  className: string;
  download?: string;
  href: string;
};

function MagneticLink({
  children,
  className,
  download,
  href,
}: MagneticLinkProps) {
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.2 });

  function handlePointerMove(event: ReactPointerEvent<HTMLAnchorElement>) {
    if (reducedMotion || event.pointerType !== "mouse") {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.12);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.16);
  }

  function resetPosition() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      className={className}
      download={download}
      href={href}
      onPointerLeave={resetPosition}
      onPointerMove={handlePointerMove}
      style={{ x: springX, y: springY }}
      whileHover={
        reducedMotion ? undefined : { scale: 1.025 }
      }
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
    >
      {children}
    </motion.a>
  );
}

function HeroVisual() {
  const reducedMotion = useReducedMotion();
  const visualRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(visualRef, { margin: "-10% 0px" });
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 110, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 110, damping: 24 });
  const rotateX = useTransform(springY, [-240, 240], [3.5, -3.5]);
  const rotateY = useTransform(springX, [-240, 240], [-4, 4]);
  const reactX = useTransform(springX, (value) => value * 0.04);
  const reactY = useTransform(springY, (value) => value * 0.04);
  const accessibilityX = useTransform(springX, (value) => value * -0.07);
  const accessibilityY = useTransform(springY, (value) => value * -0.07);
  const typescriptX = useTransform(springX, (value) => value * 0.11);
  const typescriptY = useTransform(springY, (value) => value * 0.11);

  function setTilt(event: ReactPointerEvent<HTMLDivElement>) {
    if (reducedMotion) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - bounds.left - bounds.width / 2);
    pointerY.set(event.clientY - bounds.top - bounds.height / 2);
  }

  function resetTilt() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.div
      className="hero-visual"
      onPointerDown={setTilt}
      onPointerLeave={resetTilt}
      onPointerMove={(event) => {
        if (event.pointerType === "mouse") {
          setTilt(event);
        }
      }}
      onPointerUp={resetTilt}
      ref={visualRef}
      variants={heroItemVariants}
    >
      <motion.figure
        className="hero-profile"
        style={{
          rotateX,
          rotateY,
          transformPerspective: 900,
        }}
        whileTap={reducedMotion ? undefined : { scale: 0.99 }}
      >
        <img
          src={profileImage}
          alt="Miracle Ogbemudia"
          fetchPriority="high"
        />
      </motion.figure>
      <motion.span
        className="hero-skill-tag cursor-react"
        style={{ x: reactX, y: reactY }}
        whileHover={reducedMotion ? undefined : { scale: 1.06 }}
        whileTap={reducedMotion ? undefined : { scale: 1.06 }}
      >
        <motion.span
          animate={
            reducedMotion || !isInView ? { y: 0 } : { y: [0, -8, 0] }
          }
          className="hero-skill-float"
          transition={
            reducedMotion || !isInView
              ? { duration: 0 }
              : { duration: 5, repeat: Infinity, ease: "easeInOut" }
          }
        >
          React.js
        </motion.span>
      </motion.span>
      <motion.span
        className="hero-skill-tag cursor-accessibility"
        style={{ x: accessibilityX, y: accessibilityY }}
        whileHover={reducedMotion ? undefined : { scale: 1.06 }}
        whileTap={reducedMotion ? undefined : { scale: 1.06 }}
      >
        <motion.span
          animate={
            reducedMotion || !isInView ? { y: 0 } : { y: [0, -8, 0] }
          }
          className="hero-skill-float"
          transition={
            reducedMotion || !isInView
              ? { duration: 0 }
              : {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.7,
                }
          }
        >
          Accessibility
        </motion.span>
      </motion.span>
      <motion.span
        className="hero-skill-tag cursor-typescript"
        style={{ x: typescriptX, y: typescriptY }}
        whileHover={reducedMotion ? undefined : { scale: 1.06 }}
        whileTap={reducedMotion ? undefined : { scale: 1.06 }}
      >
        <motion.span
          animate={
            reducedMotion || !isInView ? { y: 0 } : { y: [0, -8, 0] }
          }
          className="hero-skill-float"
          transition={
            reducedMotion || !isInView
              ? { duration: 0 }
              : {
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 3.2,
                }
          }
        >
          TypeScript
        </motion.span>
      </motion.span>
    </motion.div>
  );
}

function HomePage() {
  const role = "Full-stack developer";
  const [typedRole, setTypedRole] = useState("");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setTypedRole(role);
      return;
    }

    setTypedRole("");
    let character = 0;
    const timer = window.setInterval(() => {
      character += 1;
      setTypedRole(role.slice(0, character));

      if (character >= role.length) {
        window.clearInterval(timer);
      }
    }, 65);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <main id="main-content">
      <section className="hero" id="home">
        <HeroNetwork />
        <motion.div
          animate="visible"
          className="hero-layout"
          initial={reducedMotion ? false : "hidden"}
          variants={heroContainerVariants}
        >
          <motion.div className="hero-content" variants={heroContentVariants}>
            <motion.div
              className="availability-badge"
              variants={heroItemVariants}
            >
              <span aria-hidden="true" />
              Open to freelance projects and full-time software engineering
              roles
            </motion.div>
            <motion.h1 className="hero-name" variants={heroItemVariants}>
              <span>Miracle</span>
              <span>Ogbemudia</span>
            </motion.h1>
            <motion.p className="hero-role" variants={heroItemVariants}>
              <span className="terminal-prompt" aria-hidden="true">
                &gt;
              </span>
              <span className="sr-only">{role}</span>
              <span aria-hidden="true">{typedRole}</span>
              {typedRole.length < role.length && (
                <span className="role-caret" aria-hidden="true" />
              )}
            </motion.p>
          </motion.div>
          <HeroVisual />
          <motion.p
            className="hero-intro"
            variants={heroItemVariants}
          >
            I build complete web applications, from accessible interfaces and
            reliable APIs to the data systems behind them.
          </motion.p>
          <motion.div className="hero-actions" variants={heroItemVariants}>
            <MagneticLink className="button button-primary" href="#projects">
              View my work
            </MagneticLink>
            <MagneticLink className="button button-secondary" href="/contact">
              Contact me
            </MagneticLink>
            <MagneticLink
              className="button button-secondary"
              download="Miracle Ogbemudia Ehiabhile CV.pdf"
              href="/Miracle%20Ogbemudia%20Ehiabhile%20CV.pdf"
            >
              Download CV
            </MagneticLink>
          </motion.div>
        </motion.div>
      </section>
      <section className="content-section about-section" id="about">
        <div className="about-copy">
          <p className="eyebrow">About</p>
          <h2>Thoughtful from interface to implementation.</h2>
          <p>
            I build end-to-end web applications, combining responsive,
            accessible interfaces with APIs and database-backed services to
            turn ideas into useful digital products.
          </p>
          <p>
            I enjoy solving problems across the stack and writing clean,
            maintainable code. I focus on accessible interfaces, reliable
            integrations, data handling, and testing so applications work
            smoothly across devices.
          </p>
        </div>
        <aside className="profile-card" aria-label="A little more about me">
          <p>Based in</p>
          <h3>Benin City, Edo State</h3>
          <p>Interested in</p>
          <ul>
            <li>Solving complex web design challenges</li>
            <li>Accessible digital products</li>
          </ul>
        </aside>
      </section>
      <section className="content-section skills-section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2>Tools for the whole build.</h2>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <section
              className={`skill-group skill-group-${index + 1}`}
              key={group.name}
            >
              <h3>{group.name}</h3>
              <ul className="skill-tags">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <ToolTicker tools={skillGroups.flatMap((group) => group.skills)} />
      </section>
      <section className="content-section projects-section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Projects in the real world.</h2>
          <p>
            A closer look at a live product, followed by more work from my
            portfolio.
          </p>
        </div>
        <article className="project-feature">
          <div className="project-visual">
            <img
              src={featuredProject.screenshot}
              alt="Kaza homepage showing its repair quote approval interface"
              loading="lazy"
            />
          </div>
          <div className="project-feature-copy">
            <p className="project-category">{featuredProject.category}</p>
            <h3>{featuredProject.name}</h3>
            <p>{featuredProject.description}</p>
            <a
              className="project-link"
              href={featuredProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Kaza
            </a>
          </div>
        </article>
        <div className="live-projects">
          <h3>Also live</h3>
          {liveProjects.map((project) => (
            <article className="live-project-row" key={project.name}>
              <div>
                <p className="project-category">Live project</p>
                <h4>{project.name}</h4>
              </div>
              <div className="archive-description">
                <p>{project.description}</p>
                {project.features && (
                  <ul className="project-features">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                )}
              </div>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit project
              </a>
            </article>
          ))}
        </div>
        <div className="project-archive">
          <h3>More work</h3>
          {archivedProjects.map((project) => (
            <article className="archive-project" key={project.name}>
              <div>
                <p className="project-category">{project.category}</p>
                <h4>{project.name}</h4>
              </div>
              <p>{project.description}</p>
              <div className="archive-links">
                {project.stack && (
                  <ul className="project-tech">
                    {project.stack.split(", ").map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                )}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View project
                </a>
                {project.sourceUrl && (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default HomePage;
