"use client";
import Image from "next/image";
import { ArrowDownRight, Download, ArrowDown, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Social from "./Social";
import Waves from "./Waves";

const slides = [
  [
    "Profile",
    "Senior Software Engineer · Full Stack Developer",
    "I build full-stack applications with Java and Angular, and lead teams from the first client meeting to deployment on AWS.",
  ],
  [
    "Stack",
    "Angular interfaces, Spring Boot APIs",
    "I connect Angular dashboards to Java services, isolate tenant data in MySQL and deploy applications on AWS.",
  ],
  [
    "Projects",
    "From field service to real estate",
    "I’ve built tools to assign technicians, schedule property visits and track orders across multiple online stores.",
  ],
];

export default function Header() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const header = useRef(null),
    title = useRef(null),
    meter = useRef(null);
  const running = visible && !paused && !reduced;
  const [, role, summary] = slides[index];
  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(pref.matches);
    change();
    pref.addEventListener("change", change);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(header.current);
    return () => {
      observer.disconnect();
      pref.removeEventListener("change", change);
    };
  }, []);
  useEffect(() => {
    const tween = gsap.fromTo(
      meter.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 8,
        ease: "none",
        paused: true,
        onComplete: () => setIndex((i) => (i + 1) % slides.length),
      },
    );
    return () => tween.kill();
  }, [index]);
  useEffect(() => {
    gsap.getTweensOf(meter.current).forEach((tween) => tween.paused(!running));
  }, [index, running]);
  useEffect(() => {
    const el = title.current;
    if (reduced) return;
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const state = { count: 0 };
    const ctx = gsap.context(() => {
      gsap.to(state, {
        count: role.length,
        duration: 1,
        ease: "power2.out",
        onUpdate() {
          const n = Math.floor(state.count);
          el.textContent =
            role.slice(0, n) +
            role
              .slice(n, n + 6)
              .replace(
                /\S/g,
                () => letters[Math.floor(Math.random() * letters.length)],
              );
        },
        onComplete() {
          el.textContent = role;
        },
      });
      gsap.from(".summary", {
        opacity: 0,
        y: 12,
        duration: 0.55,
        ease: "power2.out",
      });
    }, header);
    return () => {
      ctx.revert();
      el.textContent = role;
    };
  }, [role, reduced]);
  return (
    <header id="top" ref={header} className={running ? "playing" : ""}>
      <Waves running={running} />
      <div className="wrap hero">
        <div>
          <p className="label intro">
            <i /> Contact me about engineering roles
          </p>
          <h1>
            <span>
              <b>
                Kuldeep Yadav<em>.</em>
              </b>
            </span>
          </h1>
          <div className="story">
            <p className="role" key={role}>
              <span className="sr-only">{role}</span>
              <span aria-hidden="true" ref={title}>
                {role}
              </span>
            </p>
            <p className="summary">{summary}</p>
          </div>
          <div className="actions intro">
            <a className="pill primary" href="#work">
              View projects <ArrowDownRight />
            </a>
            <a
              className="pill"
              href="/portfolio/resume/Kuldeep-Yadav-Resume.pdf"
              download
            >
              Download résumé <Download />
            </a>
          </div>
          <Social />
        </div>
        <div className="portrait">
          <div className="photo">
            <Image
              src="/portfolio/assets/user-image.jpg"
              fill
              priority
              alt="Kuldeep Yadav"
            />
          </div>
        </div>
      </div>
      <div className="wrap rail">
        <div className="slides" role="group" aria-label="Introduction slides">
          {slides.map(([name], i) => (
            <button
              key={name}
              aria-label={"Show " + name}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              0{i + 1}
              {i === index && (
                <span className="track">
                  <span ref={meter} />
                </span>
              )}
            </button>
          ))}
          {!reduced && (
            <button
              className="pause"
              aria-label={paused ? "Play introduction" : "Pause introduction"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          )}
        </div>
        <a href="#about" className="label">
          <ArrowDown /> Scroll to explore
        </a>
      </div>
    </header>
  );
}
