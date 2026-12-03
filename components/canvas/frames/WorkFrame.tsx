"use client";

import { ArrowRight, Plus } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import AppStoreIcon from "../../AppStoreIcon";
import { statusDot, statusLabel } from "../status";
import Frame from "../Frame";
import Polaroid from "../Polaroid";

const StatusLine = ({ project }: { project: Project }) => (
  <span className="flex items-center gap-2 text-xs font-medium tracking-widest uppercase">
    <span
      aria-hidden
      className={`h-1.5 w-1.5 rounded-full ${statusDot[project.status]}`}
    />
    {project.year} · {statusLabel[project.status]}
  </span>
);

const Tags = ({ tags }: { tags: string[] }) => (
  <span className="flex flex-wrap gap-2">
    {tags.map((tag) => (
      <span
        key={tag}
        className="rounded-full border border-paper-ink/15 px-2.5 py-0.5 text-xs text-paper-muted"
      >
        {tag}
      </span>
    ))}
  </span>
);

const WorkFrame = ({ onOpen }: { onOpen: (project: Project) => void }) => {
  const [featured, ...rest] = projects;

  return (
    <Frame id="work" label="Work">
      {/* Featured project: the print, and a short write-up beside it. */}
      <div className="grid gap-8 lg:grid-cols-5 lg:items-center lg:gap-12">
        <Polaroid
          src={featured.image ?? ""}
          alt={featured.imageAlt ?? featured.title}
          aspect="aspect-[2/1]"
          sizes="(max-width: 1024px) 100vw, 640px"
          onClick={() => onOpen(featured)}
          label={`Open ${featured.title} project details`}
          className="lg:col-span-3"
        />

        <div className="lg:col-span-2">
          <span className="text-ink-faint">
            <StatusLine project={featured} />
          </span>
          <h3 className="mt-2 text-4xl font-semibold tracking-tight text-ink">
            {featured.title}
          </h3>
          <p className="mt-3 leading-relaxed text-ink-muted">{featured.build}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink">
            {featured.highlight}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpen(featured)}
              aria-haspopup="dialog"
              className="group inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
            >
              Read the full story
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>
            {featured.links.appStore && (
              <a
                href={featured.links.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <AppStoreIcon size={16} />
                App Store
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {rest.map((project) => (
          <Polaroid
            key={project.title}
            src={project.image ?? ""}
            alt={project.imageAlt ?? project.title}
            sizes="(max-width: 768px) 100vw, 540px"
            onClick={() => onOpen(project)}
            label={`Open ${project.title} project details`}
          >
            <span className="flex items-center justify-between gap-4 text-paper-muted">
              <StatusLine project={project} />
              <span
                aria-hidden
                className="flex h-9 w-9 items-center justify-center rounded-full border border-paper-ink/15 transition-colors group-hover:border-paper-ink group-hover:text-paper-ink"
              >
                <Plus size={16} />
              </span>
            </span>
            <span className="mt-1 block text-2xl font-semibold tracking-tight md:text-3xl">
              {project.title}
            </span>
            <span className="mt-2 block text-sm leading-relaxed text-paper-muted">
              {project.highlight}
            </span>
            <span className="mt-4 block">
              <Tags tags={project.tags} />
            </span>
          </Polaroid>
        ))}
      </div>
    </Frame>
  );
};

export default WorkFrame;
