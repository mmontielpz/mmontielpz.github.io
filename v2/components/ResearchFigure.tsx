"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ZoomIn, X } from "lucide-react";
import styles from "./ResearchFigure.module.css";

export type ResearchFigureData = {
  id: string;
  title: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  source: string;
  sourceUrl: string;
};

export default function ResearchFigure({ figure }: { figure: ResearchFigureData }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const scrollLock = useRef<{ overflow: string; gutter: string; anchor: string; x: number; y: number } | null>(null);
  const unlockScroll = () => {
    if (!scrollLock.current) return;
    document.documentElement.style.overflow = scrollLock.current.overflow;
    document.documentElement.style.scrollbarGutter = scrollLock.current.gutter;
    document.documentElement.style.overflowAnchor = scrollLock.current.anchor;
    window.scrollTo(scrollLock.current.x, scrollLock.current.y);
    scrollLock.current = null;
  };
  useEffect(() => () => unlockScroll(), []);
  const openFigure = () => {
    if (!dialog.current || dialog.current.open) return;
    const root = document.documentElement;
    scrollLock.current = { overflow: root.style.overflow, gutter: root.style.scrollbarGutter, anchor: root.style.overflowAnchor, x: window.scrollX, y: window.scrollY };
    root.style.overflowAnchor = "none";
    root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    dialog.current.showModal();
    window.scrollTo(scrollLock.current.x, scrollLock.current.y);
  };
  const image = <Image src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} unoptimized />;
  return <figure className={styles.artifact} data-research-figure={figure.id}>
    <div className={styles.heading}>
      <div><p>Research artifact</p><h3>{figure.title}</h3></div>
      <a ref={trigger} className={styles.inspect} data-figure-inspect href={figure.src} target="_blank" rel="noopener noreferrer" aria-controls={`${figure.id}-dialog`} onClick={(event) => { event.preventDefault(); openFigure(); }} onKeyDown={(event) => { if (event.key === " ") { event.preventDefault(); openFigure(); } }}>
        <ZoomIn size={16} aria-hidden="true" /> Inspect full size
        <span className={styles.srOnly}>: {figure.title}</span>
      </a>
    </div>
    <div className={styles.canvas}>{image}</div>
    <figcaption><p>{figure.caption}</p><a href={figure.sourceUrl} target="_blank" rel="noopener noreferrer">{figure.source}<span className={styles.srOnly}> (opens in a new tab)</span> ↗</a><br /><a href={figure.src} target="_blank" rel="noopener noreferrer">Open original asset<span className={styles.srOnly}>: {figure.title} (opens in a new tab)</span> ↗</a></figcaption>
    <dialog id={`${figure.id}-dialog`} ref={dialog} className={styles.dialog} aria-labelledby={`${figure.id}-dialog-title`} onClose={() => { unlockScroll(); trigger.current?.focus({ preventScroll: true }); }}>
      <div className={styles.dialogHeader}><h2 id={`${figure.id}-dialog-title`}>{figure.title}</h2><button type="button" autoFocus className={styles.inspect} onClick={() => dialog.current?.close()}><X size={18} aria-hidden="true" /> Close</button></div>
      <p className={styles.hint}>Original research figure. Scroll across to inspect the labels; use Escape to close.</p>
      <div className={styles.inspectionCanvas} tabIndex={0} role="region" aria-label={`${figure.title}: scrollable full-size image`}>{image}</div>
    </dialog>
  </figure>;
}
