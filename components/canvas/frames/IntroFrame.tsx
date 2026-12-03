import { ArrowRight, Download } from "lucide-react";
import { me } from "@/content/me";
import { projects } from "@/content/projects";
import TypewriterText from "../../TypewriterText";
import Frame from "../Frame";
import Card from "../Card";
import Polaroid from "../Polaroid";
import StickyNote from "../StickyNote";

const outlineButton =
  "inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent";

const IntroFrame = () => {
  const building = projects.find((p) => p.status === "in progress");

  return (
    <Frame id="intro" label="Intro">
      <div className="grid items-center gap-10 md:grid-cols-12">
        <Card className="md:col-span-7 md:p-10">
          <TypewriterText />
          <h1 className="mt-4 text-5xl leading-[1.02] font-semibold tracking-tight text-ink sm:text-6xl lg:text-7xl">
            I&apos;m {me.name}
          </h1>
          <p className="mt-4 text-sm text-ink-faint">
            {me.role} · {me.location.city}, {me.location.country}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted md:text-xl">
            {me.hook}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
            >
              See my work
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            {me.resume && (
              <a href={me.resume} download className={outlineButton}>
                <Download size={16} />
                Download CV
              </a>
            )}
            <a href="#contact" className={outlineButton}>
              Get in touch
            </a>
          </div>
        </Card>

        <div className="mx-auto flex w-full max-w-[300px] flex-col gap-6 md:col-span-5">
          <Polaroid
            src={me.avatar}
            alt={me.avatarAlt}
            aspect="aspect-square"
            sizes="(max-width: 768px) 80vw, 300px"
            priority
          />

          {building && (
            <StickyNote
              color="yellow"
              rotate={-1.5}
              href="#work"
              label={`Now building ${building.title}. See my work.`}
            >
              <span className="block text-xs font-medium tracking-widest text-paper-muted uppercase">
                Now building
              </span>
              <span className="mt-2 flex items-baseline justify-between gap-3">
                <span className="text-2xl font-semibold tracking-tight">
                  {building.title}
                </span>
                <span className="text-sm text-paper-muted">Tech lead · iOS →</span>
              </span>
            </StickyNote>
          )}
        </div>
      </div>
    </Frame>
  );
};

export default IntroFrame;
