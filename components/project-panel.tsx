import Link from "next/link";

import { Sculpture } from "@/components/sculpture/sculpture";
import { SharedTitle } from "@/components/shared-title";
import { DetailTitle, FORWARD } from "@/components/transitions";
import { lookOf } from "@/lib/looks";
import type { Project } from "@/lib/projects";

interface ProjectPanelProps {
  project: Project;
  /** Text beside the object instead of above it. */
  wide?: boolean;
  /** On the project's own page the name is the heading, and nothing links. */
  own?: boolean;
}

export function ProjectPanel({ project, wide, own }: ProjectPanelProps) {
  const look = lookOf(project.slug);
  if (!look) return null;
  const href = `/projects/${project.slug}`;

  return (
    <article
      className="panel"
      data-panel=""
      data-wide={wide ? "" : undefined}
      style={{ background: look.ground, color: look.ink }}
    >
      <div className="panel-text">
        {own ? (
          <DetailTitle href={href}>
            <h1>{project.title}</h1>
          </DetailTitle>
        ) : (
          <h3>
            <Link href={href} transitionTypes={FORWARD}>
              <SharedTitle href={href}>
                <span>{project.title}</span>
              </SharedTitle>
            </Link>
          </h3>
        )}
        <p>{project.description}</p>
      </div>
      <Sculpture shape={look.shape} ground={look.ground} ink={look.ink} />
    </article>
  );
}
