"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Instagram,
  Linkedin,
} from "lucide-react";
import { me } from "@/content/me";
import Frame from "../Frame";
import Card from "../Card";
import StickyNote, { type StickyColor } from "../StickyNote";

/** Last path segment of a profile URL, shown as the handle. */
const handle = (url: string) =>
  new URL(url).pathname.split("/").filter(Boolean).pop() ?? "";

const socials: {
  icon: typeof Github;
  href: string;
  label: string;
  note: string;
  color: StickyColor;
  rotate: number;
}[] = [
  {
    icon: Github,
    href: me.socials.github,
    label: "GitHub",
    note: "the full archive",
    color: "cream",
    rotate: -1.5,
  },
  {
    icon: Linkedin,
    href: me.socials.linkedin,
    label: "LinkedIn",
    note: `in/${handle(me.socials.linkedin)}`,
    color: "pink",
    rotate: 1,
  },
  {
    icon: Instagram,
    href: me.socials.instagram,
    label: "Instagram",
    note: `@${handle(me.socials.instagram)}`,
    color: "cream",
    rotate: -1,
  },
];

const ContactFrame = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(me.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be refused; the mailto link still works.
    }
  };

  return (
    <Frame id="contact" label="Contact">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <Card className="lg:col-span-7 md:p-10">
          <h3 className="text-4xl leading-[1.05] font-semibold tracking-tight text-ink md:text-5xl">
            Open to new opportunities
          </h3>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            I am open to roles, collaborations and project enquiries. Email is
            the surest way to reach me, and I reply to everything that arrives.
          </p>

          <div className="mt-8 flex min-w-0 items-center gap-1">
            <a
              href={`mailto:${me.email}`}
              className="min-w-0 truncate text-lg text-ink transition-colors hover:text-accent"
            >
              {me.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-faint transition-colors hover:text-ink"
            >
              {copied ? (
                <Check size={18} className="text-accent" />
              ) : (
                <Copy size={18} />
              )}
            </button>
          </div>
          <p className="h-5 text-sm text-ink-faint" aria-live="polite">
            {copied ? "Copied to clipboard." : ""}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`mailto:${me.email}`}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
            >
              Send me an email
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            {me.resume && (
              <a
                href={me.resume}
                download
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Download size={16} />
                Download CV
                <span className="text-ink-faint">PDF</span>
              </a>
            )}
          </div>
        </Card>

        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-2">
          {socials.map(({ icon: Icon, href, label, note, color, rotate }) => (
            <li key={label}>
              <StickyNote
                rotate={rotate}
                color={color}
                href={href}
                label={`${label} (opens in a new tab)`}
                className="h-full"
              >
                <span className="flex items-start justify-between">
                  <Icon size={24} aria-hidden />
                  <ArrowUpRight
                    size={18}
                    aria-hidden
                    className="text-paper-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="mt-6 block text-xl font-semibold tracking-tight">
                  {label}
                </span>
                <span className="mt-1 block truncate text-sm text-paper-muted">
                  {note}
                </span>
              </StickyNote>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-12 text-sm text-ink-faint">
        © {new Date().getFullYear()} {me.name} · Built with Next.js, TypeScript
        &amp; Tailwind CSS
      </p>
    </Frame>
  );
};

export default ContactFrame;
