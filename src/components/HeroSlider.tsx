"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { img } from "@/lib/site";
import Icon from "./Icon";

const slides = [
  {
    image: "1507525428034-b723cf961d3e",
    eyebrow: "Beach Holidays",
    title: ["Find your own", "paradise"],
    text: "Clear water, white sand and resorts picked for you in the Maldives, Bali and beyond.",
  },
  {
    image: "1506905925346-21bda4d32df4",
    eyebrow: "Northern Pakistan",
    title: ["See the", "mountains up close"],
    text: "Guided tours of Hunza, Skardu and Naltar with comfortable transport and hotels.",
  },
  {
    image: "1512453979798-5ea266f8880c",
    eyebrow: "City Breaks",
    title: ["Visit the world's", "great cities"],
    text: "Dubai, Istanbul, Paris and Tokyo, with visas, flights and hotels arranged for you.",
  },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % slides.length), 7000);
    return () => clearInterval(id);
  }, [i]);

  const s = slides[i];

  return (
    <section className="relative isolate flex min-h-[720px] items-center overflow-hidden bg-ink pb-40 pt-32 lg:min-h-[100svh]">
      {slides.map((sl, idx) => (
        <div
          key={sl.image}
          className={`absolute inset-0 -z-10 transition-opacity duration-[1500ms] ${idx === i ? "opacity-100" : "opacity-0"}`}
          aria-hidden={idx !== i}
        >
          <Image
            src={img(sl.image, 1920)}
            alt=""
            fill
            priority={idx === 0}
            sizes="100vw"
            className={`object-cover ${idx === i ? "animate-kenburns" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink/70 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div key={i} className="max-w-3xl text-white">
          <p className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium ring-1 ring-white/25 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-accent-400" /> {s.eyebrow}
          </p>
          <h1 className="mt-6 animate-fade-up font-display text-5xl font-semibold leading-[1.05] [animation-delay:120ms] sm:text-6xl lg:text-7xl">
            {s.title[0]}
            <br />
            <span className="italic text-accent-300">{s.title[1]}</span>
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-lg text-slate-200 [animation-delay:240ms]">{s.text}</p>
          <div className="mt-9 flex animate-fade-up flex-wrap items-center gap-4 [animation-delay:360ms]">
            <Link
              href="/packages"
              className="group inline-flex items-center gap-2 rounded-full bg-accent-500 px-8 py-4 font-semibold shadow-lg shadow-accent-500/30 transition hover:bg-accent-600"
            >
              Explore Packages <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-3 font-semibold">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white/15 ring-1 ring-white/30 backdrop-blur transition hover:bg-white/25">
                <Icon name="phone" />
              </span>
              Talk to an expert
            </Link>
          </div>
        </div>

        {/* Slide controls */}
        <div className="mt-12 flex items-center gap-3">
          {slides.map((sl, idx) => (
            <button
              key={sl.image}
              onClick={() => setI(idx)}
              aria-label={`Show slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${idx === i ? "w-12 bg-accent-400" : "w-6 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
