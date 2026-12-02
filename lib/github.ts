import "server-only";

/** Build-time GitHub stats across one or more accounts. Revalidated daily (ISR). */

export type RepoCard = {
  name: string;
  owner: string;
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
  pushedAt: string;
};

export type ContributionDay = { date: string; count: number };

export type GitHubStats = {
  accounts: string[];
  publicRepos: number;
  followers: number;
  stars: number;
  languages: { name: string; share: number }[];
  recent: RepoCard[];
  /** null when no GITHUB_TOKEN is configured */
  calendar: { total: number; weeks: ContributionDay[][] } | null;
};

const REVALIDATE = 60 * 60 * 24;

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site",
  };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

async function gh<T>(path: string): Promise<T> {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: headers(),
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) throw new Error(`GitHub ${path} → ${res.status}`);
  return res.json() as Promise<T>;
}

type ApiUser = { public_repos: number; followers: number };
type ApiRepo = {
  name: string;
  owner: { login: string };
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};

async function calendarFor(login: string) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { ...headers(), "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`,
      variables: { login },
    }),
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) throw new Error(`GitHub GraphQL → ${res.status}`);
  const json = await res.json();
  const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) throw new Error("no calendar");
  return cal as {
    totalContributions: number;
    weeks: { contributionDays: { date: string; contributionCount: number }[] }[];
  };
}

export async function getGitHubStats(accounts: string[]): Promise<GitHubStats | null> {
  try {
    const users = await Promise.all(accounts.map((a) => gh<ApiUser>(`/users/${a}`)));
    const repoLists = await Promise.all(
      accounts.map((a) => gh<ApiRepo[]>(`/users/${a}/repos?per_page=100&sort=pushed`))
    );
    const repos = repoLists.flat().filter((r) => !r.fork && !r.archived);

    const langCount = new Map<string, number>();
    repos.forEach((r) => r.language && langCount.set(r.language, (langCount.get(r.language) ?? 0) + 1));
    const langTotal = [...langCount.values()].reduce((a, b) => a + b, 0) || 1;
    const languages = [...langCount.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, n]) => ({ name, share: n / langTotal }));

    const recent = [...repos]
      .sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at))
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        owner: r.owner.login,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        url: r.html_url,
        pushedAt: r.pushed_at,
      }));

    let calendar: GitHubStats["calendar"] = null;
    if (process.env.GITHUB_TOKEN) {
      try {
        const cals = await Promise.all(accounts.map(calendarFor));
        // merge accounts day-by-day onto the first account's week grid
        const byDate = new Map<string, number>();
        cals.forEach((c) =>
          c.weeks.forEach((w) =>
            w.contributionDays.forEach((d) => byDate.set(d.date, (byDate.get(d.date) ?? 0) + d.contributionCount))
          )
        );
        calendar = {
          total: cals.reduce((a, c) => a + c.totalContributions, 0),
          weeks: cals[0].weeks.map((w) =>
            w.contributionDays.map((d) => ({ date: d.date, count: byDate.get(d.date) ?? 0 }))
          ),
        };
      } catch {
        calendar = null;
      }
    }

    return {
      accounts,
      publicRepos: users.reduce((a, u) => a + u.public_repos, 0),
      followers: users.reduce((a, u) => a + u.followers, 0),
      stars: repos.reduce((a, r) => a + r.stargazers_count, 0),
      languages,
      recent,
      calendar,
    };
  } catch (err) {
    console.warn("[github] stats unavailable:", (err as Error).message);
    return null;
  }
}
