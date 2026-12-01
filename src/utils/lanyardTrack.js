const MUSIC_NAMES =
  /apple music|spotify|youtube music|soundcloud|amazon music/i;

export function fromActivity(activity) {
  const song = activity.details || activity.assets?.large_text;
  if (!song) return null;
  const artist = activity.state || '';
  return { song, artist, source: activity.name || 'Music' };
}

export function pickTrack(data) {
  if (data?.spotify?.song) {
    return {
      song: data.spotify.song,
      artist: data.spotify.artist || '',
      source: 'Spotify',
    };
  }

  const activities = Array.isArray(data?.activities) ? data.activities : [];
  const listening = activities.find(
    (a) => a.type === 2 && (a.details || a.state),
  );
  if (listening) return fromActivity(listening);

  const named = activities.find(
    (a) => MUSIC_NAMES.test(a.name || '') && (a.details || a.state),
  );
  return named ? fromActivity(named) : null;
}

export function asTrack(value) {
  if (!value || typeof value !== 'object') return null;
  const song = String(value.song || '').trim();
  if (!song) return null;
  return {
    song,
    artist: String(value.artist || ''),
    source: String(value.source || 'Music'),
  };
}

export function trackFromKv(kv) {
  const raw = kv?.last_track;
  if (!raw) return null;
  try {
    return asTrack(JSON.parse(raw));
  } catch {
    return null;
  }
}
