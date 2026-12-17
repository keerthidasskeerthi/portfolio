import React, { useEffect, useState } from "react";

const portrait = `${import.meta.env.BASE_URL}assets/keerthika-profile.jpg`;

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? " footer-brand" : ""}`} href="#home" aria-label="Keerthika Aruldass, home">
      <span className="brand-mark">K<span>.</span></span>
      <span className="brand-name">Keerthika Aruldass</span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <Brand />
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span />
      </button>
      <nav className={`site-nav${menuOpen ? " is-open" : ""}`} id="site-nav" aria-label="Main navigation">
        <a href="#work" onClick={closeMenu}>Work</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> 3D DESIGNER <span className="eyebrow-divider">/</span> CHARACTER ARTIST</p>
        <h1 id="hero-title">Making<br />characters<br />feel <em>alive.</em></h1>
        <p className="hero-intro">I’m Keerthika — I turn little sparks of imagination into expressive characters and worlds you can almost reach out and touch.</p>
        <div className="hero-actions">
          <a className="button button-lime" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
          <span className="hero-note">A little personality<br />goes a long way.</span>
        </div>
      </div>
      <div className="hero-art" aria-label="Portrait of Keerthika Aruldass">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="hero-asterisk" aria-hidden="true">✳</div>
        <div className="hero-photo-frame"><img src={portrait} alt="Keerthika Aruldass, 3D designer and character artist" /></div>
        <div className="hero-caption"><span>THE ARTIST</span><span>KA — 01</span></div>
        <div className="hero-sticker" aria-hidden="true"><span>IMAGINE</span><b>✦</b><span>SHAPE</span></div>
        <span className="hero-side-label" aria-hidden="true">FORM · FEELING · FANTASY</span>
      </div>
      <a className="scroll-cue" href="#work"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
    </section>
  );
}

function NilaArtwork() {
  return (
    <svg className="artwork artwork-nila" viewBox="0 0 520 570" role="img" aria-labelledby="nila-title">
      <title id="nila-title">Illustrated character study with a warm coral background</title>
      <defs>
        <linearGradient id="nila-skin" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffcc9a" /><stop offset="1" stopColor="#d9825d" /></linearGradient>
        <linearGradient id="nila-shirt" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#eaefca" /><stop offset="1" stopColor="#aebc82" /></linearGradient>
      </defs>
      <circle cx="260" cy="270" r="194" fill="#f4a779" opacity=".48" />
      <path d="M111 531c14-97 65-141 151-141s138 44 151 141" fill="url(#nila-shirt)" />
      <path d="M196 384v-67h128v72c-32 32-93 32-128-5" fill="#c57555" />
      <path d="M167 230c0-101 50-158 121-158 86 0 119 66 112 160l-9 93c-5 51-40 102-109 102-69 0-105-50-109-104z" fill="#25201f" />
      <path d="M195 226c0-69 31-111 86-111 58 0 90 41 90 111v76c0 67-36 108-89 108s-87-42-87-108z" fill="url(#nila-skin)" />
      <path d="M192 222c-11-69 26-139 102-143 59-3 106 43 108 115-24-10-42-29-53-58-23 37-76 59-157 57z" fill="#25201f" />
      <path d="M213 268c9-9 22-10 33-2M307 266c9-8 22-7 32 1" fill="none" stroke="#573b35" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="230" cy="288" rx="9" ry="12" fill="#312522" /><ellipse cx="323" cy="287" rx="9" ry="12" fill="#312522" />
      <path d="M263 284c-3 27-10 42 4 46" fill="none" stroke="#bf755d" strokeWidth="5" strokeLinecap="round" />
      <path d="M245 352c13 13 42 14 58-1" fill="none" stroke="#994e48" strokeWidth="6" strokeLinecap="round" />
      <circle cx="214" cy="325" r="6" fill="#e7947f" opacity=".75" /><circle cx="340" cy="324" r="6" fill="#e7947f" opacity=".75" />
      <path d="M184 220c-19 23-31 57-25 91M374 223c18 28 26 62 20 91" fill="none" stroke="#25201f" strokeWidth="17" strokeLinecap="round" />
      <path d="M253 406l17 19 17-19" fill="none" stroke="#f2d299" strokeWidth="5" />
    </svg>
  );
}

function KoruArtwork() {
  return (
    <svg className="artwork artwork-koru" viewBox="0 0 520 570" role="img" aria-labelledby="koru-title">
      <title id="koru-title">Illustrated green fantasy creature with curled horns</title>
      <defs>
        <linearGradient id="koru-fur" x1=".1" y1="0" x2=".85" y2="1"><stop stopColor="#d4e78e" /><stop offset="1" stopColor="#79a967" /></linearGradient>
        <linearGradient id="koru-ear" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e7a785" /><stop offset="1" stopColor="#c4747c" /></linearGradient>
      </defs>
      <ellipse cx="259" cy="458" rx="150" ry="28" fill="#344f95" opacity=".18" />
      <path d="M164 187c-46-72-33-116 13-119 38-2 49 54 45 100M360 184c43-75 27-117-18-116-37 1-45 57-39 103" fill="none" stroke="#e8e4bb" strokeWidth="25" strokeLinecap="round" />
      <path d="M164 187c-23-50-19-83 4-83 21 0 23 36 15 66M360 184c22-53 17-84-7-83-19 1-20 36-12 66" fill="none" stroke="#bf9d69" strokeWidth="8" strokeLinecap="round" />
      <path d="M133 240c-46-26-69-7-61 31 7 37 42 67 80 71M387 240c46-26 69-7 61 31-7 37-42 67-80 71" fill="url(#koru-ear)" stroke="#83a96a" strokeWidth="16" />
      <path d="M145 216c16-56 60-84 115-84 58 0 103 29 118 84l27 125c16 76-41 126-145 126s-161-50-145-126z" fill="url(#koru-fur)" />
      <path d="M170 336c9-22 25-34 47-34 25 0 40 16 43 40-4 19-22 31-46 31-23 0-41-14-44-37zM302 342c4-24 19-40 44-40 22 0 38 12 47 34-3 23-21 37-44 37-24 0-42-12-47-31z" fill="#f7f0ce" />
      <ellipse cx="217" cy="337" rx="8" ry="12" fill="#253344" /><ellipse cx="346" cy="337" rx="8" ry="12" fill="#253344" />
      <path d="M267 357c-10-8-18-8-27 1 4 14 13 21 27 21 14 0 23-7 27-21-9-9-17-9-27-1z" fill="#b56d72" />
      <path d="M248 393c14 10 28 10 42 0" fill="none" stroke="#597f5b" strokeWidth="5" strokeLinecap="round" />
      <path d="M177 272c12-13 29-17 46-10M319 261c17-7 34-3 46 10" fill="none" stroke="#6c8b5b" strokeWidth="7" strokeLinecap="round" />
      <path d="M206 198l18 18M277 183l-7 25M329 204l-17 17" stroke="#f3edcf" strokeWidth="9" strokeLinecap="round" opacity=".8" />
      <path d="M146 424c-23 12-36 30-37 54M371 422c21 15 33 34 31 58" fill="none" stroke="#6c9b62" strokeWidth="20" strokeLinecap="round" />
    </svg>
  );
}

function BloomArtwork() {
  return (
    <svg className="artwork artwork-bloom" viewBox="0 0 520 570" role="img" aria-labelledby="bloom-title">
      <title id="bloom-title">Abstract sculptural bust with a flower shaped headpiece</title>
      <defs>
        <linearGradient id="bloom-clay" x1=".15" y1="0" x2=".9" y2="1"><stop stopColor="#ffc49e" /><stop offset=".52" stopColor="#db8c72" /><stop offset="1" stopColor="#a85f64" /></linearGradient>
        <linearGradient id="bloom-base" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#47446c" /><stop offset="1" stopColor="#24283e" /></linearGradient>
      </defs>
      <circle cx="260" cy="273" r="193" fill="#d7c7fa" opacity=".78" />
      <path d="M148 454h225l20 61H128z" fill="url(#bloom-base)" />
      <path d="M176 440h169v21H176z" fill="#69658d" />
      <path d="M222 391h76v56h-76z" fill="url(#bloom-clay)" />
      <path d="M151 434c15-67 54-94 108-94s93 27 108 94l-31 14H182z" fill="url(#bloom-clay)" />
      <path d="M188 226c0-67 33-111 73-111s73 44 73 111v83c0 60-30 95-73 95s-73-35-73-95z" fill="url(#bloom-clay)" />
      <path d="M190 230c-14-57 13-126 70-126 57 0 84 69 70 126-18-9-33-24-45-48-25 23-57 38-95 48z" fill="#343049" />
      <path d="M211 263c8-8 18-10 27-4M292 259c9-6 19-4 27 4" fill="none" stroke="#533b47" strokeWidth="6" strokeLinecap="round" />
      <path d="M239 279v46l13 9M282 352c-10 8-20 8-30 0" fill="none" stroke="#a7605a" strokeWidth="5" strokeLinecap="round" />
      <circle cx="260" cy="92" r="15" fill="#f2ac80" /><circle cx="229" cy="99" r="14" fill="#ec9c89" /><circle cx="290" cy="99" r="14" fill="#ec9c89" /><circle cx="239" cy="68" r="13" fill="#f6c090" /><circle cx="280" cy="68" r="13" fill="#f6c090" />
      <circle cx="260" cy="86" r="9" fill="#f7e4af" />
      <path d="M224 404c18 12 54 13 73 0M192 443h-42M330 443h43" stroke="#f3b094" strokeWidth="5" opacity=".65" />
      <path d="M154 202l-15-12M364 199l15-13M134 293h-20M386 286h20" stroke="#faf3e8" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

const projects = [
  { number: "01", category: "CHARACTER DESIGN", title: "Nila, the daydreamer", label: "A face full of stories", className: "project-tall", artClass: "art-coral", Art: NilaArtwork, type: "Discuss a character design project" },
  { number: "02", category: "CREATURE DESIGN", title: "Koru, the little guardian", label: "Tiny guardian energy", className: "project-offset", artClass: "art-blue", Art: KoruArtwork, type: "Discuss a creature design project" },
  { number: "03", category: "SCULPT & SURFACE", title: "A quiet little bloom", label: "Clay, light & a little magic", className: "project-third", artClass: "art-lilac", Art: BloomArtwork, type: "Discuss a 3D form and material study" },
];

function ProjectCard({ project }) {
  const { Art } = project;
  return (
    <article className={`project-card ${project.className}`}>
      <a className={`project-art ${project.artClass}`} href="#contact" aria-label={project.type}>
        <span className="art-index">{project.number} — {project.category}</span>
        <Art />
        <span className="art-sparkle" aria-hidden="true">{project.number === "01" ? "✳" : project.number === "02" ? "✦" : "✺"}</span>
        <span className="art-label">{project.label} <b>↗</b></span>
      </a>
      <div className="project-info">
        <div><p className="project-type">{project.category}</p><h3>{project.title}</h3></div>
        <span className="project-number">{project.number}</span>
      </div>
    </article>
  );
}

function Work() {
  return (
    <section className="work section-wrap" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <div><p className="eyebrow">A FEW WORLDS IN PROGRESS</p><h2 id="work-title">Made of <em>feeling.</em></h2></div>
        <p className="section-aside">Characters with a point of view.<br />Forms with a little story to tell.</p>
      </div>
      <div className="project-grid">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
      <p className="work-footnote"><span>✳</span> Illustrated concept previews — a glimpse into the characters and forms I love to explore.</p>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about-inner section-wrap">
        <div className="about-mark" aria-hidden="true"><span>KA</span><i>✳</i></div>
        <div className="about-copy">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2 id="about-title">Curious by nature.<br /><em>Creative by choice.</em></h2>
          <p className="about-description">I’m Keerthika Aruldass, a 3D designer and character artist who loves giving shape to ideas and personality to the smallest details. I’m drawn to characters that feel warm, a little unexpected, and full of life.</p>
          <div className="interest-list" aria-label="Creative interests"><span>Character design</span><span>3D form</span><span>Expressive details</span></div>
        </div>
        <div className="about-photo"><img src={portrait} alt="Keerthika in a light blazer" loading="lazy" /><span className="photo-note">HELLO, I’M KEERTHIKA <b>✳</b></span></div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact section-wrap" id="contact" aria-labelledby="contact-title">
      <div className="contact-decoration" aria-hidden="true">✳</div>
      <p className="eyebrow">HAVE A CHARACTER IN MIND?</p>
      <h2 id="contact-title">Let’s make<br /><em>something memorable.</em></h2>
      <p className="contact-copy">Open to creative conversations, new ideas, and making lovely things together.</p>
      <a className="button button-lime contact-button" href="https://github.com/keerthidasskeerthi" target="_blank" rel="noreferrer">Start a conversation <span aria-hidden="true">↗</span></a>
      <p className="contact-hint">Find me on GitHub and say hello.</p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <Brand footer />
      <p>Made with imagination <span aria-hidden="true">✳</span></p>
      <a className="back-top" href="#home">BACK TO TOP ↑</a>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const progress = document.querySelector(".scroll-progress span");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealItems = document.querySelectorAll(
      ".section-heading, .project-card, .work-footnote, .about-inner > *, .contact .eyebrow, .contact h2, .contact-copy, .contact-button, .contact-hint, .site-footer > *",
    );

    revealItems.forEach((item, index) => {
      item.classList.add("will-reveal");
      const stagger = item.classList.contains("project-card") ? index * 120 : index % 3 * 90;
      item.style.setProperty("--reveal-delay", `${stagger}ms`);
    });

    let observer;
    if (!reducedMotion && "IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

      revealItems.forEach((item) => observer.observe(item));
      document.body.classList.add("motion-ready");
    } else {
      revealItems.forEach((item) => item.classList.add("is-revealed"));
    }

    let frame = 0;
    const updateProgress = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const amount = scrollable > 0 ? window.scrollY / scrollable : 0;
        if (progress) progress.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
        frame = 0;
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (frame) window.cancelAnimationFrame(frame);
      document.body.classList.remove("motion-ready");
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main"><Hero /><Work /><About /><Contact /></main>
      <Footer />
    </>
  );
}
