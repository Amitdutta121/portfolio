"use client";

import { useEffect, useRef, useState } from "react";
import { projectsData } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";
import { cardSurface, chipClassName, primaryPillLink, secondaryPillLink } from "./design-system";

type ProjectProps = (typeof projectsData)[number];

// Keep the tag list to about one row so every card stays compact.
const MAX_TAGS = 3;

const linkLabelMap: Record<string, string> = {
  github: "GitHub",
  paper: "Paper",
  web: "Live Site",
  android: "Android",
  ios: "iOS",
};

export default function Project({
  title,
  description,
  tags,
  imageUrl,
  links,
  category,
  slug,
}: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  // Cards share one fixed height; the description takes whatever room is left,
  // clamped to whole lines, with "See more" when it does not fit.
  const descBoxRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [lines, setLines] = useState<number | null>(null);
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const box = descBoxRef.current;
    const text = descRef.current;
    if (!box || !text || expanded) return;
    const measure = () => {
      const lineHeight = parseFloat(getComputedStyle(text).lineHeight) || 26;
      const fit = Math.max(1, Math.floor(box.clientHeight / lineHeight));
      const needed = Math.round(text.scrollHeight / lineHeight);
      setLines(fit);
      setOverflowing(needed > fit);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [expanded, description]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgess,
        opacity: opacityProgess,
      }}
      className="group h-full"
    >
      <section
        className={`${cardSurface} flex ${expanded ? "min-h-[30rem]" : "h-[30rem]"} max-w-[42rem] flex-col overflow-hidden dark:text-white`}
      >
        {imageUrl ? (
          <Link
            href={`/projects/${slug}`}
            className="relative block h-40 shrink-0 overflow-hidden bg-gray-100 dark:bg-white/5"
          >
            <Image
              src={imageUrl}
              alt={`${title} project preview`}
              quality={95}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-800 shadow-sm backdrop-blur dark:bg-black/50 dark:text-white">
              {category}
            </span>
          </Link>
        ) : (
          <div className="px-6 pt-6">
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-700 dark:bg-white/10 dark:text-white/70">
              {category}
            </span>
          </div>
        )}

        <div className="flex min-h-0 flex-1 flex-col p-6">
          <h3 className="shrink-0 text-xl font-semibold leading-snug line-clamp-2" title={title}>
            <Link href={`/projects/${slug}`} className="hover:underline">
              {title}
            </Link>
          </h3>
          <div
            ref={descBoxRef}
            className={expanded ? "mt-3" : "mt-3 min-h-0 flex-1 overflow-hidden"}
          >
            <p
              ref={descRef}
              className="leading-relaxed text-gray-700 dark:text-white/70"
              style={
                expanded || lines === null
                  ? undefined
                  : {
                      display: "-webkit-box",
                      WebkitBoxOrient: "vertical",
                      WebkitLineClamp: lines,
                      overflow: "hidden",
                    }
              }
            >
              {description}
            </p>
          </div>
          {(overflowing || expanded) && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="mt-1 self-start text-sm font-semibold text-gray-900 underline-offset-4 hover:underline dark:text-white"
            >
              {expanded ? "See less" : "See more"}
            </button>
          )}

          <ul className="mt-4 flex shrink-0 flex-wrap gap-2">
            {tags.slice(0, MAX_TAGS).map((tag, index) => (
              <li
                className={chipClassName}
                key={index}
              >
                {tag}
              </li>
            ))}
            {tags.length > MAX_TAGS && (
              <li className={chipClassName} title={tags.slice(MAX_TAGS).join(", ")}>
                +{tags.length - MAX_TAGS}
              </li>
            )}
          </ul>

          <div className="mt-5 flex shrink-0 flex-wrap gap-2">
            <Link href={`/projects/${slug}`} className={secondaryPillLink}>
              View details
              <FiArrowRight className="ml-1.5 text-[0.8rem]" />
            </Link>
            {links &&
              Object.entries(links).map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={primaryPillLink}
                >
                  {linkLabelMap[label] ?? label}
                  <FiExternalLink className="text-[0.8rem] opacity-70" />
                </a>
              ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
