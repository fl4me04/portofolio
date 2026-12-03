"use client";

import { useState } from "react";
import Image from "next/image";
import { me } from "@/content/me";
import type { Project } from "@/content/projects";
import Toolbar from "./Toolbar";
import ProjectPanel from "./ProjectPanel";
import IntroFrame from "./frames/IntroFrame";
import WorkFrame from "./frames/WorkFrame";
import AboutFrame from "./frames/AboutFrame";
import ContactFrame from "./frames/ContactFrame";

/** The whole portfolio: one scrolling board of frames, the floating
 *  toolbar, and the project panel. */
const Portfolio = () => {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <div className="pb-32">
        <header className="mx-auto flex max-w-6xl items-center gap-2.5 px-6 pt-6 pb-10 sm:px-8 md:pt-8">
          <Image
            src={me.avatar}
            alt=""
            width={32}
            height={32}
            className="rounded-full"
          />
          <span className="text-sm font-medium text-ink">{me.name}</span>
          <span className="hidden text-sm text-ink-faint sm:inline">
            · {me.role}
          </span>
        </header>

        <main className="space-y-20 md:space-y-28">
          <IntroFrame />
          <WorkFrame onOpen={setSelected} />
          <AboutFrame />
          <ContactFrame />
        </main>
      </div>

      <Toolbar />
      <ProjectPanel project={selected} onClose={() => setSelected(null)} />
    </>
  );
};

export default Portfolio;
