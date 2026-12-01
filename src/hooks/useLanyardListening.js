import { useEffect, useState } from 'react';
import { asTrack, pickTrack, trackFromKv } from '../utils/lanyardTrack';

const SHARED_URLS = [
  'https://raw.githubusercontent.com/parshipcy/parship.io/main/public/last-played.json',
  '/last-played.json',
];

function cacheKey(id) {
  return `lanyard-last-track:${id}`;
}

function readCache(id) {
  try {
    const raw = localStorage.getItem(cacheKey(id));
    return asTrack(raw ? JSON.parse(raw) : null);
  } catch {
    return null;
  }
}

function writeCache(id, track) {
  try {
    localStorage.setItem(cacheKey(id), JSON.stringify(track));
  } catch {
    /* ignore quota / private mode */
  }
}

async function readShared() {
  for (const url of SHARED_URLS) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) continue;
      const track = asTrack(await res.json());
      if (track) return track;
    } catch {
      /* try next source */
    }
  }
  return null;
}

export function useLanyardListening(discordId) {
  const [state, setState] = useState(() => ({
    live: false,
    track: discordId ? readCache(discordId) : null,
  }));

  useEffect(() => {
    if (!discordId) return undefined;
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch(
          `https://api.lanyard.rest/v1/users/${discordId}`,
        );
        if (!res.ok) throw new Error('lanyard');
        const json = await res.json();
        if (cancelled || !json?.success) return;

        const liveTrack = pickTrack(json.data);
        if (liveTrack) {
          writeCache(discordId, liveTrack);
          setState({ live: true, track: liveTrack });
          return;
        }

        const shared =
          trackFromKv(json.data.kv) || (await readShared()) || readCache(discordId);
        if (!cancelled) {
          if (shared) writeCache(discordId, shared);
          setState({ live: false, track: shared });
        }
      } catch {
        if (!cancelled) {
          const shared = (await readShared()) || readCache(discordId);
          setState({ live: false, track: shared });
        }
      }
    };

    load();
    const timer = setInterval(load, 15000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [discordId]);

  return state;
}
