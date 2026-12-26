import { loadAtomFeed } from './atom-feed';

export const streams = ([
  {
    id: 'engineering-reads',
    label: 'Engineering Reads',
    feed: 'https://feeds.alloneof.me/eng.atom',
  },
  {
    id: 'engineering-leaders',
    label: 'Leadership Reads',
    feed: 'https://feeds.alloneof.me/eng-leaders.atom',
  },
] as const).map((stream) => ({ ...stream, href: `/signals/${stream.id}/` }));

export type SignalStream = (typeof streams)[number];

export async function loadSignalFeed(stream: SignalStream) {
  try {
    return await loadAtomFeed(stream.feed);
  } catch (error) {
    console.error('Signal feed unavailable', { stream: stream.id, error: String(error) });
    return null;
  }
}
