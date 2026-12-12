/**
 * Which real interfaces each growth service page shows (2026-12-13).
 *
 * Only stories already published on /work, so no new client material is
 * exposed; every frame keeps its data-basis label and the "Not publicly
 * disclosed" outcome line through the shared DashboardStories renderer.
 *
 * A service with no matching real build lists nothing, and its page shows no
 * proof section rather than an illustration standing in for one: content
 * growth and video production have no redacted interface frames yet.
 */
import { dashboardStories, type DashboardStory } from './dashboards';

const PROOF: Record<string, readonly string[]> = {
  'ai-automation': ['sheetflow-operations', 'healthcare-clinical-operations'],
  'lead-generation': ['healthcare-clinical-operations'],
  websites: ['real-estate-acquisition', 'luxury-retail-flow'],
  'growth-systems': ['healthcare-clinical-operations', 'sheetflow-operations'],
};

export function proofForService(slug: string): DashboardStory[] {
  return (PROOF[slug] ?? []).map((storySlug) => {
    const story = dashboardStories.find((s) => s.slug === storySlug);
    if (!story) throw new Error(`service-proof: unknown story "${storySlug}" for "${slug}"`);
    return story;
  });
}
