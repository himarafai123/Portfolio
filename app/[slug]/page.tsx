import { projects } from "../projects";
import { Gallery, Live, Exercise } from "../interactive";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.name + " | Hima Rafai", description: p?.lead };
}
export default async function Story({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="story">
      <a href="/#work">All projects</a>
      <div className="topline">
        <div>
          <h1>
            {p.name}
            <span>.</span>
          </h1>
          <div>{p.tech}</div>
        </div>
        <div className="buttons">
          <Live p={p} />
          {p.slug === "linewatch" && (
            <a href="https://github.com/himarafai123/Linewatch/tree/main/server/monitoring" target="_blank" rel="noopener noreferrer">
              Backend code
            </a>
          )}
          {p.url ? (
            <a
              className="action"
              href={"https://github.com/himarafai123/" + p.name}
              target="_blank"
              rel="noopener"
            >
              {p.slug === "linewatch" ? "GitHub" : "View code"}
            </a>
          ) : (
            <span>In development</span>
          )}
        </div>
      </div>
      <p className="lead">{p.lead}</p>
      <Gallery p={p} />
      {!p.url && <Exercise />}
      {[
        ["Why I built it", p.why],
        ["Architecture", p.architecture],
        ["The challenge", p.challenge],
        ["Security", p.security],
        ["What I’d try next", p.next],
      ].map(([heading, text]) => (
        <section className="row" key={heading}>
          <h2>{heading}</h2>
          <p>{text}</p>
        </section>
      ))}
      <a className="action" href={"/" + next.slug + "/"}>
        Next project · {next.name}
      </a>
    </article>
  );
}
