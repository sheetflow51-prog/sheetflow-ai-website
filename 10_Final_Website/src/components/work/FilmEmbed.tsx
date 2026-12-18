'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { useAnalytics } from '@/lib/hooks/useAnalytics';

/**
 * The founder film, as a click-to-load YouTube player.
 *
 * Nothing from YouTube loads until the visitor presses play: the page carries
 * only a ~50 kB poster, so the film costs the case study no LCP, no third-party
 * script and no cookies before consent to watch. The player itself comes from
 * youtube-nocookie.com, and YouTube streams the full 1080p60 master adaptively,
 * which a self-hosted 160 MB file could not do on a phone connection.
 */
export function FilmEmbed({
  youtubeId,
  title,
  poster,
  duration,
}: {
  youtubeId: string;
  title: string;
  poster: string;
  duration: string;
}) {
  const [playing, setPlaying] = useState(false);
  const { track } = useAnalytics();

  return (
    <figure className="mt-14">
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&cc_load_policy=1&modestbranding=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setPlaying(true);
              track('video_play', { page: 'building-whats-next' });
            }}
            className="group absolute inset-0 h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            aria-label={`Play the film: ${title} (${duration}, English subtitles)`}
          >
            <Image src={poster} alt="" fill sizes="(min-width: 1024px) 960px, 100vw" className="object-cover" />
            <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/10" aria-hidden="true" />
            <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-black shadow-xl transition-transform group-hover:scale-105" aria-hidden="true">
              <Play className="ml-1 h-8 w-8" fill="currentColor" />
            </span>
            <span className="absolute bottom-4 left-4 rounded-md bg-black/70 px-2.5 py-1 font-mono text-[12px] text-white" aria-hidden="true">
              {duration} · subtitles
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-[13px] text-ink-400">
        {title}. The approved founder film, with English subtitles. Plays from YouTube.
      </figcaption>
    </figure>
  );
}
