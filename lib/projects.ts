export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  /** Short enough to follow a comma: "chat-viewer, WhatsApp Chat Viewer". */
  note: string;
  longDescription: string;
  image: string;
  screenshots: string[];
  highlights: { title: string; description: string }[];
  tags: string[];
  category: "open-source" | "e-commerce" | "web" | "saas";
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  date: string;
  stars: number;
}

interface Repo {
  name: string;
  highlights?: Project["highlights"];
  description: string;
  stars: number;
  language: string | null;
  date: string;
  liveUrl?: string;
}

/** Public repositories on github.com/logpr, newest data from the GitHub API. */
const repos: Repo[] = [
  {
    name: "pass2key",
    highlights: [
      { title: "Works as a normal key", description: "Browsers see a standard FIDO2 security key and need no extension or flags." },
      { title: "Encrypted on the drive", description: "The vault uses Argon2id and XChaCha20-Poly1305. Your other files on the drive stay untouched." },
      { title: "Gone when unplugged", description: "Removing the drive or locking the vault destroys the virtual key and wipes its secrets from memory." },
    ],
    description: "Turns an ordinary USB drive into a passkey for Linux, with an encrypted vault.",
    stars: 0,
    language: "Rust",
    date: "2026-12-26",
  },
  {
    name: "chat-viewer",
    highlights: [
      { title: "Any export", description: "Opens the .txt and .zip files WhatsApp produces, with media previews." },
      { title: "Private", description: "Conversations are read in the browser and never uploaded." },
      { title: "Filter by person", description: "Show only what one participant wrote." },
    ],
    description:
      "Reads exported WhatsApp conversations in the browser, without uploading them.",
    stars: 1,
    language: "TypeScript",
    date: "2026-11-05",
  },
  {
    name: "clipboard-history",
    highlights: [
      { title: "Opens where you are", description: "Press Super+V and the history appears beside the pointer." },
      { title: "Stays local", description: "History is kept in a private database on your computer." },
      { title: "Your limit", description: "Keep between 5 and 200 items." },
    ],
    description:
      "Clipboard history popup for Omarchy that keeps text, links, code and images.",
    stars: 1,
    language: "Rust",
    date: "2026-10-25",
  },
  {
    name: "draw-whiteboard",
    description: "",
    stars: 1,
    language: "TypeScript",
    date: "2026-11-05",
  },
  {
    name: "markdown-viewer",
    description: "",
    stars: 1,
    language: "TypeScript",
    date: "2026-11-05",
  },
  {
    name: "Omasnitch",
    highlights: [
      { title: "Per application", description: "Allow or block each program, or allow it once, for ten minutes or until restart." },
      { title: "Stops open connections", description: "A block also ends traffic on connections that were already open." },
      { title: "Profiles", description: "Separate rules for home, work and public Wi-Fi." },
    ],
    description:
      "Application firewall for Omarchy that shows what each program connects to.",
    stars: 1,
    language: "QML",
    date: "2026-10-25",
    liveUrl: "https://plugins.omarchy.org/plugin.html?id=vesp.omasnitch",
  },
  {
    name: "omnark-engine",
    description:
      "Windows container manager built on WSL Containers, with part of the Docker Engine API.",
    stars: 1,
    language: "C++",
    date: "2026-11-07",
  },
  {
    name: "onepage-website",
    description: "",
    stars: 1,
    language: "TypeScript",
    date: "2026-11-05",
  },
  {
    name: "openwatch",
    description: "",
    stars: 1,
    language: "JavaScript",
    date: "2026-11-04",
  },
  {
    name: "hypr-connect",
    description:
      "Local network agent that shares a folder with an Android app, paired by QR code.",
    stars: 0,
    language: "Rust",
    date: "2026-11-07",
  },
  {
    name: "omarchy-config",
    description:
      "Shareable Omarchy desktop configuration with a one-command installer and an exact undo.",
    stars: 0,
    language: "Shell",
    date: "2026-12-04",
  },
  {
    name: "repodrop",
    highlights: [
      { title: "Just type the name", description: "Enter owner/repo in your shell and the files land in the current folder." },
      { title: "Five shells", description: "Works in Bash, Zsh, Fish, Nushell and PowerShell." },
      { title: "No Git needed", description: "Files come directly from GitHub at a single commit, and nothing in the repository is run." },
    ],
    description:
      "Download GitHub repositories directly from your terminal. No Git, no URLs, no command prefixes.",
    stars: 0,
    language: "Rust",
    date: "2026-12-16",
  },
  {
    name: "taggle",
    description: "Self-hosted API that serves Discord presence and GitHub activity as JSON, live updates and status cards.",
    stars: 0,
    language: "Rust",
    date: "2026-11-12",
  },
  {
    name: "varp",
    description: "This website.",
    stars: 0,
    language: "TypeScript",
    date: "2026-11-08",
  },
  {
    name: "vaultenc",
    description: "Desktop password vault that keeps everything on the device, encrypted.",
    stars: 0,
    language: "TypeScript",
    date: "2026-11-08",
  },
];

function noteOf(description: string): string {
  return description.replace(/\.$/, "");
}

export const projects: Project[] = repos.map((repo) => ({
  id: repo.name.toLowerCase(),
  slug: repo.name.toLowerCase(),
  title: repo.name,
  description: repo.description,
  note: noteOf(repo.description),
  longDescription: "",
  image: "",
  screenshots: [],
  highlights: repo.highlights ?? [],
  tags: repo.language ? [repo.language] : [],
  category: "open-source",
  liveUrl: repo.liveUrl,
  githubUrl: `https://github.com/logpr/${repo.name}`,
  featured: false,
  date: repo.date,
  stars: repo.stars,
}));

/** What the home page shows, in this order. */
const FEATURED = ["pass2key", "omasnitch", "repodrop", "clipboard-history", "chat-viewer"];

export function featuredProjects(): Project[] {
  return FEATURED.map((slug) => projects.find((project) => project.slug === slug)).filter(
    (project): project is Project => Boolean(project)
  );
}

for (const project of featuredProjects()) project.featured = true;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => {
    const byDate = new Date(b.date).getTime() - new Date(a.date).getTime();
    if (byDate !== 0) return byDate;
    return a.title.localeCompare(b.title);
  });
}
