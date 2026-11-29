"use client";

import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";

const VIDEO_ID = "F1sPmG4JUcY";
const VIDEO_TITLE = "What is Goddess Consciousness";
const WATCH_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`;
const POSTER_URL = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`;
// Privacy-enhanced host: no YouTube cookies until the visitor chooses to play.
const EMBED_URL = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`;

/**
 * Premium editorial film feature. The YouTube iframe is only mounted after an
 * explicit click, so the page stays fast and no third-party cookies are set
 * for visitors who do not watch.
 */
export default function AboutFilm() {
  const [playing, setPlaying] = useState(false);

  return (
    <section
      aria-labelledby="about-film-title"
      className="relative overflow-hidden bg-[#160b0b] px-4 py-8 text-white sm:px-8 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8b0f0f]/25 blur-3xl"
      />
      <div className="relative mx-auto max-w-[1200px]">
        <div data-film-head className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ddb829] sm:text-xs sm:tracking-[0.26em]">
            In her own words
          </p>
          <h2
            id="about-film-title"
            className="mt-2 text-balance font-serif text-[1.6rem] leading-[1.08] tracking-[-0.025em] sm:mt-5 sm:text-5xl sm:leading-[1.06] sm:tracking-[-0.03em] lg:text-6xl"
          >
            A conversation on{" "}
            <em className="text-[#f0d060]">Goddess consciousness.</em>
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-[13.5px] leading-6 text-[#efe5d2]/80 sm:mt-6 sm:text-lg sm:leading-8">
            Manisha in conversation with Adi Shakti Life on leadership, the
            divine feminine and the practices that shape a grounded life.
          </p>
        </div>

        <div data-film-frame className="mx-auto mt-6 max-w-4xl sm:mt-14">
          <div className="relative aspect-video overflow-hidden border-[3px] border-[#ddb829] bg-[#3a0909] shadow-[0_36px_80px_-44px_rgba(0,0,0,0.9)] sm:border-[6px]">
            {playing ? (
              <iframe
                className="absolute inset-0 size-full"
                src={EMBED_URL}
                title={`${VIDEO_TITLE} — Manisha Belvalkar`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`Play ${VIDEO_TITLE} — Manisha Belvalkar`}
                className="group absolute inset-0 size-full cursor-pointer bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#f0d060]"
                style={{
                  backgroundImage: `linear-gradient(to top, rgba(12,4,4,0.92) 0%, rgba(12,4,4,0.2) 55%, rgba(12,4,4,0.12) 100%), url("${POSTER_URL}")`,
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 ring-1 ring-inset ring-[#ddb829]/25 transition-colors duration-500 group-hover:ring-[#f0d060]/60"
                />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="relative grid size-14 place-items-center rounded-full bg-[#ddb829] text-[#3b2118] shadow-[0_0_0_8px_rgba(221,184,41,0.16),0_18px_44px_-12px_rgba(0,0,0,0.8)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110 group-hover:bg-[#f0d060] group-hover:shadow-[0_0_0_14px_rgba(221,184,41,0.22),0_22px_52px_-12px_rgba(0,0,0,0.85)] sm:size-24">
                    <Play className="ml-0.5 size-5 fill-current sm:size-8" strokeWidth={1.4} />
                  </span>
                </span>
                <span className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-0.5 bg-gradient-to-t from-[#160b0b]/95 via-[#160b0b]/55 to-transparent px-4 pb-4 pt-12 text-left sm:px-8 sm:pb-7 sm:pt-20">
                  <span className="font-serif text-base leading-tight text-white sm:text-2xl">
                    {VIDEO_TITLE}
                  </span>
                  <span className="text-[0.6rem] uppercase tracking-[0.16em] text-[#f0d060] sm:text-xs sm:tracking-[0.18em]">
                    Adi Shakti Life · Featuring Dr. Manisha Belvalkar
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="mx-auto mt-4 flex max-w-4xl flex-col items-center justify-between gap-3 sm:mt-8 sm:flex-row">
          <a
            href={WATCH_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#ddb829]/60 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f0d060] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5 hover:border-[#f0d060] hover:bg-[#ddb829] hover:text-[#3b2118] active:scale-[0.98] sm:min-h-12 sm:text-xs"
          >
            Watch on YouTube
            <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-4" strokeWidth={1.7} />
          </a>
          <span className="text-[11px] text-[#efe5d2]/55 sm:text-sm">
            Sound on for the full conversation.
          </span>
        </div>
      </div>
    </section>
  );
}
