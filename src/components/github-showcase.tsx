import { ArrowUpRight, GitFork, Github, Star, Clock3 } from "lucide-react";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
  pushed_at: string;
  default_branch: string;
};

const pinnedRepositories = [
  { name: "onecore-digital-hub", title: "OneCore Digital Hub", focus: "Enterprise business platform · In active development" },
  { name: "peachcar", title: "Peachcar", focus: "Vehicle marketplace · Live site, inventory pending" }
];

async function getRepository(name: string): Promise<Repo | null> {
  try {
    const response = await fetch("https://api.github.com/repos/kiiplangatemanuel-bit/" + name, {
      headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
      next: { revalidate: 3600 }
    });
    if (!response.ok) return null;
    return await response.json() as Repo;
  } catch {
    return null;
  }
}

export default async function GithubShowcase() {
  let recentRepos: Repo[] = [];
  let profile: { public_repos?: number; followers?: number } = {};
  let pinned: (Repo & { title: string; focus: string })[] = [];

  try {
    const headers = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
    const [repoResponse, profileResponse, pinnedResults] = await Promise.all([
      fetch("https://api.github.com/users/kiiplangatemanuel-bit/repos?sort=updated&per_page=12", { headers, next: { revalidate: 3600 } }),
      fetch("https://api.github.com/users/kiiplangatemanuel-bit", { headers, next: { revalidate: 3600 } }),
      Promise.all(pinnedRepositories.map(async item => ({ item, repo: await getRepository(item.name) })))
    ]);
    if (repoResponse.ok) recentRepos = (await repoResponse.json() as Repo[]).filter(repo => !repo.fork);
    if (profileResponse.ok) profile = await profileResponse.json();
    pinned = pinnedResults.flatMap(({ item, repo }) => repo ? [{ ...repo, title: item.title, focus: item.focus }] : []);
  } catch {
    /* The portfolio remains usable when GitHub is unavailable. */
  }

  const pinnedNames = new Set(pinned.map(repo => repo.name));
  const recent = recentRepos.filter(repo => !pinnedNames.has(repo.name)).slice(0, 6);

  return <section className="section github-section" id="github">
    <div className="section-heading">
      <div><div className="section-kicker">07 / Source code & activity</div><h2>Built in the open.</h2></div>
      <p className="muted">Selected project repositories and recent public work, retrieved directly from GitHub.</p>
    </div>
    <div className="github-stats">
      <span><strong>{profile.public_repos ?? "—"}</strong> public repositories</span>
      <span><strong>{profile.followers ?? "—"}</strong> followers</span>
      <a href="https://github.com/kiiplangatemanuel-bit" target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={15}/></a>
    </div>
    {pinned.length > 0 && <>
      <div className="github-featured-heading">SELECTED PROJECT REPOSITORIES</div>
      <div className="github-grid github-featured-grid">
        {pinned.map(repo => <a className="github-card github-featured-card" href={repo.html_url} key={repo.id} target="_blank" rel="noreferrer">
          <div><Github size={17}/><strong>{repo.title}</strong><ArrowUpRight size={15}/></div>
          <p>{repo.description || repo.focus}</p>
          <small>{repo.language || "Source repository"} <span><Star size={12}/> {repo.stargazers_count}</span><span><GitFork size={12}/> {repo.forks_count}</span></small>
          <span className="github-repo-focus">{repo.focus}</span>
          <span className="github-pushed"><Clock3 size={12}/> Last pushed {new Date(repo.pushed_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
        </a>)}
      </div>
    </>}
    {recent.length > 0 && <>
      <div className="github-featured-heading github-recent-heading">RECENT PUBLIC REPOSITORIES</div>
      <div className="github-grid">{recent.map(repo => <a className="github-card" href={repo.html_url} key={repo.id} target="_blank" rel="noreferrer">
        <div><Github size={17}/><strong>{repo.name}</strong><ArrowUpRight size={15}/></div>
        <p>{repo.description || "Public software project."}</p>
        <small>{repo.language || "Code"} <span><Star size={12}/> {repo.stargazers_count}</span><span><GitFork size={12}/> {repo.forks_count}</span></small>
        <span className="github-pushed"><Clock3 size={12}/> Last pushed {new Date(repo.pushed_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
      </a>)}</div>
    </>}
    {pinned.length === 0 && recent.length === 0 && <p className="muted">GitHub repositories are temporarily unavailable. Visit the profile directly for current activity.</p>}
    <p className="github-note">Repository details refresh hourly. Stars, forks and push dates are GitHub metadata, not claims of product adoption or commercial results. Explore the <a href="https://github.com/kiiplangatemanuel-bit?tab=repositories" target="_blank" rel="noreferrer">complete repository list</a> and <a href="https://github.com/kiiplangatemanuel-bit?tab=overview" target="_blank" rel="noreferrer">contribution overview</a>.</p>
  </section>;
}
