import Site from "@/components/Site";
import { featured, archive } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Site />
      {/* Plain-text version of the page for search engines and screen readers */}
      <div className="sr-only">
        <h1>Mehtab Hussain, software developer</h1>
        <p>
          Software developer from Pakistan building school management software, POS systems, installment tracking,
          mobile apps and websites, with an AI-assisted workflow.
        </p>
        <h2>Projects</h2>
        <ul>
          {featured.map((p) => (
            <li key={p.slug}>
              {p.name}: {p.description} {p.live && <a href={p.live}>{p.live}</a>}
            </li>
          ))}
        </ul>
        <h2>More builds</h2>
        <ul>
          {archive.map((a) => (
            <li key={a.name}>
              {a.name}: {a.description}
            </li>
          ))}
        </ul>
        <h2>Contact</h2>
        <p>
          Email <a href="mailto:mehtabmughal688@gmail.com">mehtabmughal688@gmail.com</a>, phone 0327-3366851.
        </p>
      </div>
    </>
  );
}
