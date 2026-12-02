import { githubAccounts } from "@/constants/portfolio";
import { getGitHubStats } from "@/lib/github";
import { GitHubView } from "@/components/github-view";

/** Server component: fetches GitHub data at build time (revalidated daily). */
export async function GitHubSection() {
  const stats = await getGitHubStats(githubAccounts);
  return <GitHubView stats={stats} accounts={githubAccounts} />;
}
