import { me } from "@/content/me";
import Frame from "../Frame";
import Card from "../Card";
import StickyNote from "../StickyNote";

const AboutFrame = () => (
  <Frame id="about" label="About">
    <div className="grid gap-10 md:grid-cols-2 md:items-start">
      <Card className="md:p-10">
        <h3 className="text-3xl font-semibold tracking-tight text-ink">About</h3>
        <div className="mt-5 space-y-4">
          {me.about.map((paragraph) => (
            <p
              key={paragraph}
              className="leading-relaxed text-ink-muted md:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </Card>

      <div className="flex flex-col gap-10">
        <StickyNote color="pink" rotate={1} className="sm:p-8">
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-2xl font-semibold tracking-tight">
              Currently
            </span>
            <span className="text-xs text-paper-muted">
              updated {me.now.updated}
            </span>
          </span>
          <ul className="mt-4 space-y-3">
            {me.now.items.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed">
                <span
                  aria-hidden
                  className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-paper-ink"
                />
                {item}
              </li>
            ))}
          </ul>
        </StickyNote>

        <Card>
          <h3 className="text-2xl font-semibold tracking-tight text-ink">Stack</h3>
          <dl className="mt-5 space-y-4">
            {Object.entries(me.stack).map(([group, items]) => (
              <div key={group}>
                <dt className="mb-2 text-xs font-medium tracking-widest text-ink-faint uppercase">
                  {group}
                </dt>
                <dd className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line px-3 py-1 text-xs text-ink-muted"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </div>
  </Frame>
);

export default AboutFrame;
