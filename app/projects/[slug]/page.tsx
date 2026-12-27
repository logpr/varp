import fs from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjectBySlug, getAllProjects } from "@/lib/projects";
import { lookOf } from "@/lib/looks";
import { SITE_NAME, SITE_URL, baseOpenGraph, baseTwitter } from "@/lib/site";
import { ProjectPanel } from "@/components/project-panel";
import { ZoomableImage } from "@/components/zoomable-image";
import { BACK, DetailTitle, PageTransition } from "@/components/transitions";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found", robots: { index: false } };
  }

  const url = `${SITE_URL}/projects/${project.slug}`;

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      ...baseOpenGraph,
      title: `${project.title} | ${SITE_NAME}`,
      description: project.description,
      url,
    },
    twitter: {
      ...baseTwitter,
      title: `${project.title} | ${SITE_NAME}`,
      description: project.description,
    },
    alternates: {
      canonical: url,
    },
  };
}

function publicFileExists(file: string): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", file));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const screenshots = project.screenshots.filter(publicFileExists);

  const link = (href: string) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
      {href.replace(/^https:\/\/|\?.*$/g, "")}
    </a>
  );

  const facts: { name: string; text: React.ReactNode }[] = [
    ...project.highlights.map((highlight) => ({ name: highlight.title, text: highlight.description })),
    ...(project.tags.length > 0 ? [{ name: "Written in", text: project.tags.join(", ") }] : []),
    ...(project.liveUrl ? [{ name: "Website", text: link(project.liveUrl) }] : []),
    ...(project.githubUrl ? [{ name: "Source", text: link(project.githubUrl) }] : []),
  ];

  return (
    <PageTransition>
      <article>
        {lookOf(project.slug) ? (
          <ProjectPanel project={project} wide own />
        ) : (
          <header>
            <DetailTitle href={`/projects/${project.slug}`}>
              <h1 className="display">{project.title}</h1>
            </DetailTitle>
            {project.description && <p className="mt-6 max-w-[48ch] text-lead">{project.description}</p>}
          </header>
        )}

        {project.image && publicFileExists(project.image) && (
          <div className="mt-12">
            <ZoomableImage src={project.image} alt={project.title} priority />
          </div>
        )}

        {project.longDescription.trim() && (
          <div className="mt-12 max-w-[62ch] space-y-6">
            {project.longDescription
              .split("\n\n")
              .filter((paragraph) => paragraph.trim())
              .map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
          </div>
        )}

        <dl className="list mt-12">
          {facts.map((fact) => (
            <div key={fact.name}>
              <dt className="list-name">{fact.name}</dt>
              <dd className="list-text">{fact.text}</dd>
            </div>
          ))}
        </dl>

        {screenshots.length > 0 && (
          <div className="mt-12 space-y-6">
            {screenshots.map((src, index) => (
              <ZoomableImage key={src} src={src} alt={`${project.title}, screenshot ${index + 1}`} />
            ))}
          </div>
        )}

        <p className="mt-14">
          <Link href="/projects" className="text-link" transitionTypes={BACK}>
            All projects
          </Link>
        </p>
      </article>
    </PageTransition>
  );
}
