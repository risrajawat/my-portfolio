"use client";
import { motion, MotionConfig } from "motion/react";
import { Download, Mail, ArrowDown } from "lucide-react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/data";

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="home" className="glow">
        <div className="wrap grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.5fr_1fr]">
          <Reveal from="left">
          <p className="flex items-center gap-2 text-sm text-muted"><span className="h-2 w-2 rounded-full bg-lime" /> Open to Internship Opportunities</p>
          <h1 className="my-8 font-display text-[clamp(2.7rem,11vw,7rem)] font-bold leading-[0.9] tracking-tighter">
            {["BUILDING","INTELLIGENT","SOFTWARE."].map((w, i) => (
              <span key={w} className="block overflow-hidden">
                <motion.span className={`block ${i === 2 ? "text-lime" : ""}`} initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ delay: i * 0.12, duration: 0.6 }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <p className="max-w-xl text-lg text-muted">Hey, I’m Rishabh Singh, a Full Stack &amp; GenAI Developer building practical AI-powered products and modern web applications.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-solid">Explore My Work <ArrowDown size={16} /></a>
            <a href="/resume.pdf" download="Rishabh_Singh_Resume.pdf" className="btn">Download Resume <Download size={16} /></a>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 text-sm">
            <a className="link" href={site.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="link" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="link flex items-center gap-1" href={`mailto:${site.email}`}><Mail size={14} /> Email</a>
          </div>
          </Reveal>
          <Reveal from="right" delay={0.2}>
            <div className="relative mx-auto aspect-square w-full max-w-md">
              <motion.div aria-hidden className="hex absolute inset-0 bg-lime" animate={{ rotate: [0, 6, 0] }} transition={{ duration: 8, repeat: Infinity }} />
              <div className="hex absolute inset-2 bg-card" />
              <Image src="/rishabh1.png" alt="Rishabh Singh" fill priority sizes="(min-width:1024px) 450px, 90vw" className="object-contain object-bottom p-4" />
            </div>
          </Reveal>
        </div>
      </section>
    </MotionConfig>
  );
}
