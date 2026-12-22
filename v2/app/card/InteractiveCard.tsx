"use client";

/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, MouseEvent } from "react";
import { useState, useSyncExternalStore } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Globe,
  MapPin,
  RotateCw,
  Share2,
} from "lucide-react";
import { portrait } from "../../content/portrait";
import { site } from "../../content/site";
import {
  GitHubIcon,
  GmailIcon,
  GoogleScholarIcon,
  LinkedInIcon,
  OrcidIcon,
} from "./BrandIcons";
import styles from "./card.module.css";

const CARD_URL = "https://miguelmontiel.com/card/";
const PROFESSIONAL_EMAIL = "mmontielpz@gmail.com";
const FACE_EVENT = "card-face-change";

type Face = "info" | "qr";

const channels = [
  { label: "Website", href: "https://miguelmontiel.com/", icon: Globe, external: false, brandColor: undefined },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/miguel-angel-lopez-montiel/",
    icon: LinkedInIcon,
    external: true,
    brandColor: "#0A66C2",
  },
  {
    label: "GitHub",
    href: "https://github.com/mmontielpz",
    icon: GitHubIcon,
    external: true,
    brandColor: undefined,
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=ejQAKasAAAAJ",
    icon: GoogleScholarIcon,
    external: true,
    brandColor: "#4285F4",
  },
  {
    label: "ORCID",
    href: "https://orcid.org/0000-0001-5367-9801",
    icon: OrcidIcon,
    external: true,
    brandColor: "#A6CE39",
  },
  {
    label: "Email",
    href: `mailto:${PROFESSIONAL_EMAIL}`,
    icon: GmailIcon,
    external: false,
    brandColor: "#EA4335",
  },
] as const;

function readFaceFromUrl(): Face {
  if (typeof window === "undefined") return "info";
  const params = new URLSearchParams(window.location.search);
  return params.get("view") === "qr" ? "qr" : "info";
}

function subscribeFace(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(FACE_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(FACE_EVENT, callback);
  };
}

export default function InteractiveCard() {
  const face = useSyncExternalStore<Face>(subscribeFace, readFaceFromUrl, () => "info");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");

  function switchFace(next: Face) {
    if (typeof window !== "undefined") {
      const targetUrl = next === "qr" ? "/card/?view=qr" : "/card/";
      window.history.replaceState(null, "", targetUrl);
      window.dispatchEvent(new Event(FACE_EVENT));
    }
  }

  function handleSurfaceClick(event: MouseEvent<HTMLElement>, next: Face) {
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, button, [data-no-flip]")) return;
    if (typeof window !== "undefined" && window.getSelection()?.toString().trim()) return;
    switchFace(next);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(CARD_URL);
      setCopied(true);
      setStatus("Link copied.");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatus(CARD_URL);
    }
  }

  async function shareCard() {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${site.name} — ${site.specialization}`,
          text: "Machine Learning Engineer | Applied AI, Computer Vision & Efficient ML",
          url: CARD_URL,
        });
        setStatus("Shared.");
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
      }
    }
    await copyLink();
  }

  const isQr = face === "qr";

  return (
    <div className={styles.stage} data-standalone-card="">
      <div className={styles.flipper} data-face={face}>
        {/* Front Face — QR Presentation */}
        <section
          className={`${styles.face} ${styles.frontFace}`}
          aria-label="QR code card face"
          aria-hidden={!isQr}
          inert={!isQr}
          data-card-face="qr"
          onClick={(e) => handleSurfaceClick(e, "info")}
        >
          <button
            type="button"
            className={styles.cornerFlip}
            onClick={() => switchFace("info")}
            aria-label="Flip card to professional details"
            title="Flip card"
          >
            <RotateCw size={15} className={styles.cornerFlipIcon} aria-hidden="true" />
          </button>

          <div className={styles.frontBody}>
            <h1 className={styles.frontName}>{site.name}</h1>
            <p className={styles.frontRole}>{site.specialization}</p>

            <div className={styles.qrWrap} data-no-flip="">
              <img
                src="/card-qr.svg"
                alt="QR code linking to https://miguelmontiel.com/card/"
                width={268}
                height={268}
                className={styles.qrImg}
              />
            </div>

            <p className={styles.scanLabel}>Scan to connect</p>
            <p className={styles.domainLabel}>miguelmontiel.com</p>
          </div>

          <p className={styles.tapHint} aria-hidden="true">
            Tap to flip
          </p>
        </section>

        {/* Back Face — Professional Identity */}
        <section
          className={`${styles.face} ${styles.backFace}`}
          aria-label="Professional identity card face"
          aria-hidden={isQr}
          inert={isQr}
          data-card-face="info"
          onClick={(e) => handleSurfaceClick(e, "qr")}
        >
          <button
            type="button"
            className={styles.cornerFlip}
            onClick={() => switchFace("qr")}
            aria-label="Flip card to QR code"
            title="Flip card"
          >
            <RotateCw size={15} className={styles.cornerFlipIcon} aria-hidden="true" />
          </button>

          <div className={styles.backBody}>
            <div className={styles.backHeader}>
              <img
                src={portrait.src}
                alt={portrait.alt}
                width={64}
                height={64}
                className={styles.backAvatar}
                decoding="async"
              />
              <p className={styles.backName}>{site.name}</p>
              <p className={styles.backRole}>{site.specialization}</p>
              <p className={styles.backFocus}>Computer Vision, Efficient ML &amp; Applied AI</p>
              <p className={styles.location}>
                <MapPin size={14} aria-hidden="true" />
                Tijuana, Mexico
              </p>
            </div>

            <ul className={styles.channelList} aria-label="Professional channels">
              {channels.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className={styles.channelLink}
                      style={
                        item.brandColor
                          ? ({ "--brand-color": item.brandColor } as CSSProperties)
                          : undefined
                      }
                      {...(item.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      <span className={styles.channelLeft}>
                        <Icon width={20} height={20} className={styles.brandIcon} aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className={styles.utilityRow}>
              <a
                href="/miguel-lopez-montiel.vcf"
                download="miguel-lopez-montiel.vcf"
                className={styles.utilityBtn}
              >
                <Download size={14} aria-hidden="true" />
                Save Contact
              </a>
              <button type="button" onClick={shareCard} className={styles.utilityBtn}>
                <Share2 size={14} aria-hidden="true" />
                Share
              </button>
              <button type="button" onClick={copyLink} className={styles.utilityBtn}>
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? "Copied" : "Copy Link"}
              </button>
            </div>

            <span className={styles.status} role="status" aria-live="polite">
              {status}
            </span>
          </div>

          <p className={styles.tapHint} aria-hidden="true">
            Tap to flip
          </p>
        </section>
      </div>
    </div>
  );
}
