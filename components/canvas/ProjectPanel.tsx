"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/content/projects";
import AppStoreIcon from "../AppStoreIcon";
import { statusDot, statusLabel } from "./status";

const Block = ({ label, children }: { label: string; children: string }) => (
  <div className="border-t border-line pt-4">
    <p className="mb-2 text-xs tracking-widest text-accent uppercase">{label}</p>
    <p className="leading-relaxed text-ink-muted">{children}</p>
  </div>
);

/**
 * Full write-up for one project, in a native modal <dialog>. The browser
 * supplies focus trapping, Esc to close, an inert page behind it, and
 * returns focus to the project that opened it (shown with a focus ring
 * only when it was opened from the keyboard).
 */
const ProjectPanel = ({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) => {
  const ref = useRef<HTMLDialogElement>(null);
  /** Whether the last thing the visitor did was a click or tap. */
  const lastInputWasPointer = useRef(true);
  /** Whether the panel was opened that way. */
  const openedByPointer = useRef(true);

  useEffect(() => {
    const pointer = () => (lastInputWasPointer.current = true);
    const keyboard = () => (lastInputWasPointer.current = false);
    window.addEventListener("pointerdown", pointer, true);
    window.addEventListener("keydown", keyboard, true);
    return () => {
      window.removeEventListener("pointerdown", pointer, true);
      window.removeEventListener("keydown", keyboard, true);
    };
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      openedByPointer.current = lastInputWasPointer.current;
      dialog.showModal();
      // showModal() focuses the first button (the close button), which
      // draws a focus ring after a mouse click. Focus the panel itself so
      // nothing is outlined; Tab still reaches the close button first.
      dialog.focus();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={() => {
        // Closing returns focus to the project that opened the panel. If
        // the panel was opened by a click, closing with Esc would still
        // ring that project as if it had been reached by keyboard, so let
        // go of focus there. Keyboard users keep their place and the ring.
        if (openedByPointer.current) {
          (document.activeElement as HTMLElement | null)?.blur();
        }
        onClose();
      }}
      // A click that lands on the dialog element itself, not its content,
      // is a click on the backdrop.
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      aria-labelledby="project-panel-title"
      tabIndex={-1}
      className="panel m-auto outline-none max-h-[90dvh] w-[min(720px,calc(100%-32px))] overflow-y-auto overscroll-contain rounded-2xl border border-line bg-bg-raised p-0 text-ink"
    >
      {project && (
        <article>
          <div className="relative aspect-video w-full bg-bg">
            {project.image && (
              <Image
                src={project.image}
                alt={project.imageAlt ?? project.title}
                fill
                sizes="720px"
                className="object-cover"
              />
            )}
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close project details"
              className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg/75 text-ink backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
            >
              <X size={16} />
            </button>
          </div>

          <div className="space-y-4 p-6 md:p-8">
            <div>
              <p className="flex items-center gap-2 text-xs tracking-widest text-ink-faint uppercase">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${statusDot[project.status]}`}
                />
                {project.year} · {statusLabel[project.status]}
              </p>
              <h2
                id="project-panel-title"
                className="mt-2 text-3xl leading-tight font-semibold tracking-tight text-ink md:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-2 text-sm text-ink-muted">{project.role}</p>
            </div>

            <p className="leading-relaxed text-ink-muted">{project.problem}</p>
            <p className="leading-relaxed text-ink-muted">{project.build}</p>

            <Block label="Challenge">{project.hardPart}</Block>
            {project.wouldChange && (
              <Block label="In hindsight">{project.wouldChange}</Block>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line px-3 py-1 text-xs text-ink-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="flex gap-5">
                {project.links.repo && (
                  <Link
                    href={project.links.repo}
                    target="_blank"
                    aria-label={`${project.title} source code on GitHub`}
                    className="text-ink-faint transition-colors hover:text-ink"
                  >
                    <Github size={20} />
                  </Link>
                )}
                {project.links.appStore && (
                  <Link
                    href={project.links.appStore}
                    target="_blank"
                    aria-label={`${project.title} on the App Store`}
                    className="text-ink-faint transition-colors hover:text-accent"
                  >
                    <AppStoreIcon size={20} />
                  </Link>
                )}
                {project.links.demo && (
                  <Link
                    href={project.links.demo}
                    target="_blank"
                    aria-label={`Visit ${project.title}`}
                    className="text-ink-faint transition-colors hover:text-accent"
                  >
                    <ExternalLink size={20} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </article>
      )}
    </dialog>
  );
};

export default ProjectPanel;
