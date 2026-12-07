const profile = 'https://github.com/eminentgu';
const upstream = 'https://github.com/open-goat/pequalnp-proofs';
const merged = upstream + '/pulls?q=is%3Apr+is%3Amerged+author%3Aeminentgu';

// Public GitHub REST repositories, merged PR search and GraphQL contribution calendar.
// Commit contributions cover Jan 1–Dec 7, 2026, summed only over public repositories.
export function GitHubActivity() {
  return (
    <aside id="github" className="github-ledger wrap" aria-labelledby="github-heading">
      <div className="ledger-heading"><h2 id="github-heading"><a href={profile}>On GitHub ↗</a></h2><time dateTime="2026-12-07">7 December 2026</time></div>
      <dl className="ledger-numbers">
        <div><dt>Public repositories</dt><dd><a href={profile + '?tab=repositories'}>38</a><small>21 original · 17 forks</small></dd></div>
        <div><dt>Stars on my projects</dt><dd><a href={profile + '?tab=repositories&q=&type=source&sort=stargazers'}>62</a><small>Across my original repos</small></dd></div>
        <div><dt>Commit contributions</dt><dd><a href={profile + '?tab=overview&from=2026-01-01&to=2026-12-07'}>88</a><small>Public repositories · 2026 to date</small></dd></div>
        <div><dt>Upstream project stars</dt><dd><a href={upstream}>403</a><small><a href={merged}>4 PRs merged into pequalnp-proofs ↗</a></small></dd></div>
      </dl>
      <ul className="repo-links" aria-label="Selected public projects">
        <li><a href={profile + '/MRPD'}>MRPD <span>15 ★</span></a></li>
        <li><a href={profile + '/CIARD'}>CIARD <span>15 ★</span></a></li>
        <li><a href={profile + '/DMMPT'}>DMMPT <span>10 ★</span></a></li>
        <li><a href={profile + '/skyrail'}>Skyrail <span>1 ★</span></a></li>
      </ul>
      <p className="ledger-note">In one of those Lean 4 contributions, I adapted an existing certificate to prove a lower bound of 15 gates for a nine-input Boolean function. <a href={upstream + '/pull/9174'}>Read the proof change ↗</a></p>
    </aside>
  );
}
