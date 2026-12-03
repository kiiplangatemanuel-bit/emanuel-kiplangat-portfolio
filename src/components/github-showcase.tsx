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
  { name: "onecore-digital-hub", title: "OneCore Digital Hub", focus: "Enterprise business platform · In active development", url: "https://github.com/kiiplangatemanuel-bit/onecore-digital-hub" },
  { name: "peachcar", title: "Peachcar", focus: "Vehicle marketplace · Live site, inventory pending", url: "https://github.com/kiiplangatemanuel-bit/peachcar" }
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

function pushedDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default async function GithubShowcase() {
  let recentRepos: Repo[] = [];
  let profile: { public_repos?: number; followers?: number } = {};
  const pinnedResults = await Promise.all(pinnedRepositories.map(async item => ({ item, repo: await getRepository(item.name) })));
  const pinned = pinnedResults.map(({ item, repo }) => ({
    ...item,
    url: repo?.html_url ?? item.url,
    description: repo?.description ?? item.focus,
    language: repo?.language ?? null,
    stars: repo?.stargazers_count,
    forks: repo?.forks_count,
    pushedAt: repo?.pushed_at
  }));

  try {
    const headers = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
    const [repoResponse, profileResponse] = await Promise.all([
      fetch("https://api.github.com/users/kiiplangatemanuel-bit/repos?sort=updated&per_page=12", { headers, next: { revalidate: 3600 } }),
      fetch("https://api.github.com/users/kiiplangatemanuel-bit", { headers, next: { revalidate: 3600 } })
    ]);
    if (repoResponse.ok) recentRepos = (await repoResponse.json() as Repo[]).filter(repo => !repo.fork);
    if (profileResponse.ok) profile = await profileResponse.json();
  } catch {
    /* Curated repository links remain available when GitHub's API is unavailable. */
  }

  const pinnedNames = new Set(pinned.map(repo => repo.name));
  const recent = recentRepos.filter(repo => !pinnedNames.has(repo.name)).slice(0, 6);

  return <section className="section github-section" id="github">
    <div className="section-heading">
      <div><div className="section-kicker">07 / Source code & activity</div><h2>Built in the open.</h2></div>
      <p className="muted">Selected project repositories and recent public work, retrieved directly from GitHub when its API is available.</p>
    </div>
    <div className="github-stats">
      <span><strong>{profile.public_repos ?? "—"}</strong> public repositories</span>
      <span><strong>{profile.followers ?? "—"}</strong> followers</span>
      <a href="https://github.com/kiiplangatemanuel-bit" target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={15}/></a>
    </div>
    <div className="github-featured-heading">SELECTED PROJECT REPOSITORIES</div>
    <div className="github-grid github-featured-grid">
      {pinned.map(repo => <a className="github-card github-featured-card" href={repo.url} key={repo.name} target="_blank" rel="noreferrer">
        <div><Github size={17}/><strong>{repo.title}</strong><ArrowUpRight size={15}/></div>
        <p>{repo.description}</p>
        <small>{repo.language || "Source repository"}{repo.stars !== undefined && <span><Star size={12}/> {repo.stars}</span>}{repo.forks !== undefined && <span><GitFork size={12}/> {repo.forks}</span>}</small>
        <span className="github-repo-focus">{repo.focus}</span>
        {repo.pushedAt && <span className="github-pushed"><Clock3 size={12}/> Last pushed {pushedDate(repo.pushedAt)}</span>}
      </a>)}
    </div>
    {recent.length > 0 && <>
      <div className="github-featured-heading github-recent-heading">RECENT PUBLIC REPOSITORIES</div>
      <div className="github-grid">{recent.map(repo => <a className="github-card" href={repo.html_url} key={repo.id} target="_blank" rel="noreferrer">
        <div><Github size={17}/><strong>{repo.name}</strong><ArrowUpRight size={15}/></div>
        <p>{repo.description || "Public software project."}</p>
        <small>{repo.language || "Code"} <span><Star size={12}/> {repo.stargazers_count}</span><span><GitFork size={12}/> {repo.forks_count}</span></small>
        <span className="github-pushed"><Clock3 size={12}/> Last pushed {pushedDate(repo.pushed_at)}</span>
      </a>)}</div>
    </>}
    <p className="github-note">Repository metadata refreshes hourly when GitHub responds. Stars, forks and push dates are platform metadata, not claims of product adoption or commercial results. Explore the <a href="https://github.com/kiiplangatemanuel-bit?tab=repositories" target="_blank" rel="noreferrer">complete repository list</a> and <a href="https://github.com/kiiplangatemanuel-bit?tab=overview" target="_blank" rel="noreferrer">contribution overview</a>.</p>
  </section>;
}
