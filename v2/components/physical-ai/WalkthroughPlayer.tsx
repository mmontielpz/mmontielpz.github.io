"use client";

import { ExternalLink, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { physicalAiWalkthrough as walkthrough } from "../../content/physical-ai";
import styles from "./PhysicalAi.module.css";

const { chapters, poster } = walkthrough;

const youtubeAt = (seconds: number) => `${walkthrough.watchUrl}${seconds > 0 ? `&t=${seconds}s` : ""}`;

// Privacy-conscious facade: nothing from YouTube loads until the visitor activates the player.
export default function WalkthroughPlayer() {
  const [start, setStart] = useState<number | null>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => { if (start !== null) frame.current?.focus(); }, [start]);

  // Client-side navigation from the homepage scrolls to #walkthrough but does not move focus; do it here.
  useEffect(() => {
    const focusSection = () => { if (window.location.hash === "#walkthrough") document.getElementById("walkthrough")?.focus({ preventScroll: true }); };
    focusSection();
    window.addEventListener("hashchange", focusSection);
    return () => window.removeEventListener("hashchange", focusSection);
  }, []);

  const src = start === null ? "" : `${walkthrough.embedUrl}?autoplay=1&rel=0&playsinline=1${start > 0 ? `&start=${start}` : ""}`;

  return (
    <>
      <div className={styles.walkPlayer}>
        {start === null ? (
          <>
            <button
              type="button"
              className={styles.walkPlay}
              data-js-only=""
              aria-label={`Play video: ${walkthrough.title}, ${walkthrough.duration}`}
              onClick={() => setStart(0)}
            >
              <picture>
                <source media="(max-width: 650px)" srcSet={poster.compactSrc} />
                <img src={poster.src} width={poster.width} height={poster.height} alt="" loading="lazy" decoding="async" />
              </picture>
              <span className={styles.walkPlayIcon} aria-hidden="true"><Play size={30} fill="currentColor" /></span>
              <span className={styles.walkPlayLabel} aria-hidden="true">Play · {walkthrough.duration}</span>
            </button>
            <noscript>
              <style>{"[data-js-only]{display:none!important}"}</style>
              <a className={styles.walkPlay} href={walkthrough.watchUrl} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={poster.src} width={poster.width} height={poster.height} alt="" />
                <span className={styles.walkPlayLabel}>Watch on YouTube · {walkthrough.duration}</span>
              </a>
            </noscript>
          </>
        ) : (
          <iframe
            ref={frame}
            key={src}
            src={src}
            title={`${walkthrough.title} (YouTube video player)`}
            width={960}
            height={540}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
      </div>
      <p className={styles.walkNote}>
        <a href={walkthrough.watchUrl} target="_blank" rel="noopener noreferrer">
          Watch on YouTube <ExternalLink size={14} aria-hidden="true" />
        </a>
        <span> · Loads from youtube-nocookie.com only after you press play.</span>
      </p>
      <details className={styles.chapters} open>
        <summary>Chapters ({chapters.length})</summary>
        <ol aria-label="Technical walkthrough chapters">
          {chapters.map(({ time, seconds, title }) => (
            <li key={time}>
              <a
                href={youtubeAt(seconds)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => { event.preventDefault(); setStart(seconds); }}
              >
                <time>{time}</time> {title}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </>
  );
}
