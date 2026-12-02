import { useEffect, useState } from 'react';

const cache = new Map();
const inflight = new Map();

function loadContributions(username) {
  if (cache.has(username)) return Promise.resolve(cache.get(username));
  if (inflight.has(username)) return inflight.get(username);

  const request = fetch(
    `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
  )
    .then((res) => {
      if (!res.ok) throw new Error('contributions fetch failed');
      return res.json();
    })
    .then((data) => {
      const result = { data, error: false };
      cache.set(username, result);
      inflight.delete(username);
      return result;
    })
    .catch(() => {
      const result = { data: null, error: true };
      cache.set(username, result);
      inflight.delete(username);
      return result;
    });

  inflight.set(username, request);
  return request;
}

export function useGitHubContributions(username) {
  const cached = username ? cache.get(username) : null;
  const [data, setData] = useState(cached?.data ?? null);
  const [error, setError] = useState(cached?.error ?? false);

  useEffect(() => {
    if (!username) return undefined;
    if (cache.has(username)) {
      const hit = cache.get(username);
      setData(hit.data);
      setError(hit.error);
      return undefined;
    }

    let cancelled = false;
    loadContributions(username).then((result) => {
      if (cancelled) return;
      setData(result.data);
      setError(result.error);
    });

    return () => {
      cancelled = true;
    };
  }, [username]);

  return { data, error };
}

export function contributionsToWeeks(contributions) {
  if (!contributions?.length) return [];
  const weeks = [];
  for (let i = 0; i < contributions.length; i += 7) {
    weeks.push(contributions.slice(i, i + 7));
  }
  return weeks;
}
