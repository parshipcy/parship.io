import { CONFIG } from '../data/content';
import { OSS_REPOS } from '../data/opensource';
import {
  contributionsToWeeks,
  useGitHubContributions,
} from '../hooks/useGitHubContributions';
import { SpiralCta } from './SpiralCta';

function mergedPrCount(org) {
  return org.prs.filter((item) => item.kind !== 'issue').length;
}

export function OpenSourceSection() {
  const username = CONFIG.githubUsername;
  const { data, error } = useGitHubContributions(username);
  const weeks = contributionsToWeeks(data?.contributions);
  const total =
    data?.total?.lastYear ??
    data?.contributions?.reduce((sum, d) => sum + d.count, 0) ??
    0;

  return (
    <section id="opensource" className="sec oss-sec" aria-labelledby="h-oss">
      <h2 id="h-oss" className="rv">
        Open Source
      </h2>

      <div className="oss-graph rv">
        {error ? (
          <p className="oss-fallback muted">Could not load the graph.</p>
        ) : weeks.length ? (
          <>
            <div
              className="contrib-graph-wrap"
              role="img"
              aria-label={`${total.toLocaleString()} GitHub contributions in the last year for ${username}`}
            >
              <div className="contrib-graph">
                {weeks.map((week, weekIndex) => (
                  <div className="contrib-week" key={weekIndex}>
                    {week.map((day) => (
                      <span
                        key={day.date}
                        className={`contrib-day level-${day.level}`}
                        title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="contrib-foot">
              <p className="contrib-total">
                {total.toLocaleString()} contributions in the last year
              </p>
              <div className="contrib-orgs">
                {OSS_REPOS.map((org) => {
                  const merged = mergedPrCount(org);
                  const owner = org.repo.split('/')[0];
                  return (
                    <a
                      key={org.repo}
                      className="contrib-org"
                      href={org.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${org.name}, @${owner}, ${merged} merged pull request${merged === 1 ? '' : 's'}`}
                    >
                      <img
                        className={org.logoCrop ? 'is-crop' : undefined}
                        src={org.logo}
                        alt=""
                      />
                      <span className="contrib-org-tip">
                        @{owner} · {merged} merged PR
                        {merged === 1 ? '' : 's'}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <p className="oss-fallback muted" aria-busy="true">
            Loading contribution graph…
          </p>
        )}
      </div>
      <SpiralCta
        to="/opensource"
        side="left"
        id="oss"
        lead="There's more than the graph."
        action="see my PRs"
      />
    </section>
  );
}
