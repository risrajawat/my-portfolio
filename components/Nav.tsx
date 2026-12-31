"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";

const ids = ["home","about","projects","skills","achievements","contact"];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
      <nav aria-label="Main" className="wrap flex flex-wrap items-center justify-between py-4">
        <Link href="/" className="font-display font-bold">RISHABH.DEV</Link>
        <button className="lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 pt-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-7 lg:pt-0`}>
          {ids.map(id => <li key={id}><Link href={`/#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "location" : undefined} className="capitalize text-muted transition hover:text-ink aria-[current]:text-lime">{id}</Link></li>)}
          <li><a href="/resume.pdf" download="Rishabh_Singh_Resume.pdf" className="btn"><Download size={16} /> Resume</a></li>
        </ul>
      </nav>
    </header>
  );
}
