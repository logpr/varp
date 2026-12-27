import Link from "next/link";

import { List } from "@/components/list";
import { ProjectPanel } from "@/components/project-panel";
import { FORWARD } from "@/components/transitions";
import { elsewhere, work } from "@/lib/home";
import { featuredProjects, getAllProjects } from "@/lib/projects";
import { Film } from "./film";

export interface Post {
  title: string;
  href: string;
  date: string;
}

const monthYear = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });

export function Home({ writing }: { writing: Post[] }) {
  return (
    <>
      <h1 className="display">Varp makes security tools, system software and one documentary.</h1>

      <div className="intro">
        <p>
          I&apos;ve always been drawn to the things hidden beneath the surface. The systems nobody sees, the
          protocols nobody questions, the quiet complexity behind a blinking cursor. At{" "}
          <a href="https://weond.com" target="_blank" rel="noopener noreferrer" className="text-link">
            Weond
          </a>{" "}
          I turn that curiosity into products. To me, hacking was never about breaking things.
        </p>
        <ul>
          {elsewhere.map((line) => (
            <li key={line.name}>
              <a href={line.href} target="_blank" rel="me noopener noreferrer" className="text-link">
                {line.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <section aria-label="Projects and film" className="quilt">
        {featuredProjects().map((project, index) => (
          <ProjectPanel key={project.slug} project={project} wide={index === 0} />
        ))}
        <Film />
      </section>
      <p className="mt-6">
        <Link href="/projects" className="text-link" transitionTypes={FORWARD}>
          See all {getAllProjects().length} projects
        </Link>
      </p>

      <section className="block">
        <h2>Work</h2>
        <List items={work.map((line) => ({ name: line.name, href: line.href, text: line.note }))} />
      </section>

      <section className="block">
        <h2>Blog</h2>
        <List
          items={writing.map((post) => ({
            name: post.title,
            href: post.href,
            text: (
              <time dateTime={post.date}>
                {monthYear.format(new Date(`${post.date.slice(0, 10)}T12:00:00`))}
              </time>
            ),
          }))}
        />
      </section>
    </>
  );
}
