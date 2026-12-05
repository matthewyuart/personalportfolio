import Image from "next/image";
import Compare from "@/components/Compare";
import Reel from "@/components/Reel";
import { stanfordSim as s, type Fig, type Project } from "@/content/content";

// Stanford Simulator's case study follows its handoff layout (impact first,
// then process), so it gets its own article instead of ProjectArticle.
// All copy, captions, and alt text live in content.ts with the rest of
// the site's writing.

const SIZES = "(max-width: 640px) 92vw, 660px";

function FigImg({ img, sizes = SIZES }: { img: Fig; sizes?: string }) {
  return <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes={sizes} />;
}

function Split({
  p,
  heading,
}: {
  p: Project;
  heading: string;
}) {
  const sec = p.study?.find((x) => x.heading === heading);
  if (!sec) return null;
  return (
    <section className="split">
      <h2 className="study-h">{sec.heading}</h2>
      <div className="split-body">
        {sec.body.map((para) => (
          <p key={para.slice(0, 24)}>{para}</p>
        ))}
      </div>
    </section>
  );
}

export default function StanfordArticle({ p }: { p: Project }) {
  return (
    <article className="proj">
      <div className="proj-head">
        <h1>{p.title}</h1>
      </div>

      <div className="proj-meta-grid">
        <div>
          <p className="k">Year</p>
          <p className="v">{p.year}</p>
        </div>
        <div>
          <p className="k">Type</p>
          <p className="v">{p.tag}</p>
        </div>
        {p.stack && (
          <div>
            <p className="k">Stack</p>
            <p className="v">{p.stack}</p>
          </div>
        )}
        {p.links && (
          <div>
            <p className="k">Links</p>
            <p className="v proj-links">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                  {l.label} ↗
                </a>
              ))}
            </p>
          </div>
        )}
      </div>

      {/* 1 · hero loop with the headline and dek over the sky */}
      <div className="ss-hero">
        <Reel src={s.hero.video} poster={s.hero.poster.src} />
        <div className="ss-hero-text">
          <p className="ss-headline">{s.headline}</p>
          <p className="ss-dek">{s.dek}</p>
          <a className="ss-play" href={s.hero.play.href} target="_blank" rel="noreferrer">
            {s.hero.play.label} ↗
          </a>
        </div>
      </div>

      {/* 2 · impact strip, live type */}
      <div className="ss-stats">
        {s.stats.map((st) => (
          <div key={st.k}>
            <p className="n">{st.n}</p>
            <p className="k">{st.k}</p>
          </div>
        ))}
      </div>

      <section className="split">
        <h2 className="study-h">Overview</h2>
        <div className="split-body">
          {p.body.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      </section>

      {/* 3 · the moment it went viral: the real post (linked) over the
          real Cloudflare week */}
      <Split p={p} heading="What happened" />
      <figure className="ss-fig">
        <div className="ss-stack">
          <a href={s.viral.postHref} target="_blank" rel="noreferrer" aria-label="Open the launch post on X">
            <FigImg img={s.viral.post} />
          </a>
          <FigImg img={s.viral.chart} />
        </div>
        <figcaption className="ss-cap">
          {s.viral.caption} {s.viral.line}
        </figcaption>
      </figure>

      {/* 4 · a community */}
      <figure className="ss-fig">
        <FigImg img={s.globe.img} />
        <figcaption className="ss-cap">{s.globe.caption}</figcaption>
      </figure>

      {/* 5 · the problem */}
      <Split p={p} heading="The problem" />
      <figure className="ss-fig">
        <FigImg img={s.problem.img} />
      </figure>

      {/* 6 · the look: time of day, then the palette as swatches */}
      <Split p={p} heading="The approach" />
      <figure className="ss-fig">
        <div className="ss-grid ss-grid--2">
          {s.timeOfDay.imgs.map((img) => (
            <div key={img.src} className="ss-crop" style={{ aspectRatio: "3 / 2" }}>
              <Image src={img.src} alt={img.alt} fill sizes="(max-width: 640px) 46vw, 330px" style={{ objectFit: "cover" }} />
            </div>
          ))}
        </div>
        <figcaption className="ss-cap">{s.timeOfDay.caption}</figcaption>
      </figure>
      <div className="ss-swatches">
        {s.palette.map((sw) => (
          <div key={sw.hex} className="ss-swatch">
            <span className="chip" style={{ background: sw.hex }} aria-hidden />
            <span className="name">{sw.name}</span>
            <span className="hex">{sw.hex}</span>
          </div>
        ))}
      </div>
      <p className="ss-typenote">{s.typeNote}</p>

      {/* 7 · real first, then stylised: drag the sliders */}
      {s.sliders.map((sl) => (
        <Compare key={sl.before.src} before={sl.before} after={sl.after} caption={sl.caption} />
      ))}

      {/* 8 · how I worked with AI */}
      <Split p={p} heading="How I worked with AI" />
      <figure className="ss-fig">
        <FigImg img={s.workflow.img} />
        <figcaption className="ss-cap">{s.workflow.caption}</figcaption>
      </figure>
      <figure className="ss-fig">
        <div className="ss-grid ss-grid--3">
          {s.labs.imgs.map((img) => (
            <FigImg key={img.src} img={img} sizes="(max-width: 640px) 92vw, 215px" />
          ))}
        </div>
        <figcaption className="ss-cap">{s.labs.caption}</figcaption>
      </figure>
      <figure className="ss-fig ss-fig--small">
        <FigImg img={s.poses} sizes="(max-width: 640px) 80vw, 440px" />
      </figure>

      <Split p={p} heading="What I'd tell another designer" />

      {/* 9 · campus tour */}
      <figure className="ss-fig">
        <div className="ss-grid ss-grid--2">
          {s.tour.map((img) => (
            <FigImg key={img.src} img={img} sizes="(max-width: 640px) 46vw, 330px" />
          ))}
        </div>
      </figure>

      {/* 10 · end on the reflection */}
      <Split p={p} heading="Reflection" />

      <div className="ss-credits">
        {s.credits.map((c) => (
          <p key={c.slice(0, 24)}>{c}</p>
        ))}
      </div>
    </article>
  );
}
