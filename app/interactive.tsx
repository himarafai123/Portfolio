"use client";
import { useState, useEffect } from "react";
import { projects, type Project } from "./projects";
export function Desk() {
  const [i, set] = useState(0);
  return (
    <button
      id="desk"
      aria-label="Change the computer screen"
      onClick={() => set((i + 1) % 4)}
    >
      <img
        src="/assets/desk.svg"
        width="600"
        height="450"
        alt="A smiling retro computer and a pot of flowers"
      />
      {i > 0 && <span id="pixel">{["", "Hi!", "</>", "♥"][i]}</span>}
    </button>
  );
}
export function Clock() {
  const [time, set] = useState("");
  useEffect(() => {
    const update = () =>
      set(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Colombo",
          hour: "numeric",
          minute: "2-digit",
        }),
      );
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);
  return <div className="clock">Kandy, Sri Lanka {time && " · " + time}</div>;
}
export function Live({ p }: { p: Project }) {
  return p.url ? (
    <a
      href={p.url}
      className="outline"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={"Open " + p.name + " in a new tab"}
    >
      {p.slug === "linewatch" ? "Interactive demo" : p.slug === "briefcove" ? "Open demo" : "Visit website"}
    </a>
  ) : null;
}
export function Work() {
  const [filter, set] = useState("All");
  return (
    <section id="work">
      <div className="heading">
        <h2>Selected projects</h2>
        <div className="filters" role="group" aria-label="Technology">
          {["All", "Django", "TypeScript"].map((x) => (
            <button key={x} aria-pressed={filter === x} onClick={() => set(x)}>
              {x}
            </button>
          ))}
        </div>
      </div>
      <div className="grid">
        {projects
          .filter((p) => filter === "All" || p.tech.includes(filter))
          .map((p) => (
            <article key={p.slug} className="project">
              <a href={"/" + p.slug + "/"}>
                <span className="art">
                  <img src={"/" + p.art} alt="" />
                  {!p.url && <span className="tag">In development</span>}
                </span>
                <strong>{p.name}</strong>
              </a>
              <p>{p.tag}</p>
              <small>{p.tech}</small>
              <div className="buttons">
                <a className="action" href={"/" + p.slug + "/"}>
                  {p.url ? "Case study" : "Explore prototype"}
                </a>
                <Live p={p} />
              </div>
            </article>
          ))}
      </div>
    </section>
  );
}
export function Gallery({ p }: { p: Project }) {
  const [n, set] = useState(0),
    [play, run] = useState(false);
  const count = p.captions.length;
  useEffect(() => {
    if (!play) return;
    const timer = setTimeout(() => {
      if (n === count - 1) run(false);
      else set(n + 1);
    }, 30000 / count);
    return () => clearTimeout(timer);
  }, [play, n, count]);
  const src =
    "/" + (p.url ? p.slug + (n || "") : ["isle3", "isle6"][n]) + ".webp";
  return (
    <figure className="gallery">
      <a href={src} target="_blank" rel="noopener" title="Open full size">
        <img key={src} src={src} alt={p.captions[n]} />
      </a>
      <figcaption className="flex flex-wrap items-center justify-between gap-4">
        <div className="filters">
          <button
            onClick={() => {
              if (!play) set(0);
              run(!play);
            }}
          >
            {play ? "Pause" : "Play 30s tour"}
          </button>
          {p.captions.map((x, i) => (
            <button
              key={i}
              aria-label={"Show screen " + (i + 1)}
              aria-pressed={i === n}
              onClick={() => {
                run(false);
                set(i);
              }}
            >
              0{i + 1}
            </button>
          ))}
        </div>
        <a href={src} target="_blank" rel="noopener">
          Full size
        </a>
      </figcaption>
      <p aria-live="polite">{p.captions[n]}</p>
    </figure>
  );
}
export function Exercise() {
  const [feedback, set] = useState("");
  return (
    <aside className="exercise">
      <h2>Try a café challenge</h2>
      <p>Which line prints today's special?</p>
      <code>drink = "Ceylon tea"</code>
      <div className="buttons">
        {['print("drink")', "print(drink)"].map((code, i) => (
          <button
            className="outline"
            key={i}
            onClick={() =>
              set(
                i
                  ? "Ceylon tea. Correct! Python looks up the value stored in drink."
                  : "That prints the word “drink”. Try the variable without quotes.",
              )
            }
          >
            <code>{code}</code>
          </button>
        ))}
      </div>
      <output>{feedback}</output>
    </aside>
  );
}
