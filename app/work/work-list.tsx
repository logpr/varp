import { jobs, type Rich } from "@/lib/work";

function RichText({ value }: { value: Rich }) {
  if (typeof value === "string") return value;
  return value.map((segment, index) =>
    typeof segment === "string" ? (
      segment
    ) : (
      <a key={index} href={segment.href} target="_blank" rel="noopener noreferrer" className="text-link">
        {segment.text}
      </a>
    )
  );
}

/* Links from the home page land on a job by its id. */
export function WorkList() {
  return (
    <div className="mt-12 grid gap-12">
      {jobs.map((job) => (
        <article key={job.id} id={job.id} className="scroll-mt-10">
          <h2 className="text-[1.75rem] leading-8 tracking-[-0.035em]">{job.company}</h2>
          <p className="mt-1 font-medium">{job.role}</p>
          <p className="mt-2 text-ink-2">
            <RichText value={job.description} />
          </p>
          {job.achievements.map((achievement, index) => (
            <p key={index} className="mt-2 text-ink-2">
              <RichText value={achievement} />
            </p>
          ))}
        </article>
      ))}
    </div>
  );
}
