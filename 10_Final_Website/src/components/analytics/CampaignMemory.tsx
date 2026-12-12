'use client';

import { useEffect } from 'react';

import { rememberCampaign } from '@/lib/campaign-memory';

/**
 * Remembers the campaign tags of the page a visitor landed on, for this visit
 * only, so the /book form can still record where the visitor came from after
 * they have read other pages first. See `lib/campaign-memory.ts`.
 *
 * Mounted once in the root layout. The layout survives client-side
 * navigation, so this runs on the landing page, which is the only page that
 * carries the tags. Renders nothing.
 */
export default function CampaignMemory() {
  useEffect(() => {
    rememberCampaign(window.location.search, window.location.pathname);
  }, []);
  return null;
}
