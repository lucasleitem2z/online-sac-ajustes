import { DEFAULT_PROJECT_COLOR_PALETTE } from "@agencia/m2z-dashboard";
import {
  createDefaultSnapshot,
  mergeSnapshots,
  type PageSlug,
} from "@/lib/snapshots/defaults";
import { getSectionBackgroundsForSlug } from "@/lib/section-backgrounds";
import type { PageSnapshot } from "@/context/PageContext";

const DEFAULT_THEME = DEFAULT_PROJECT_COLOR_PALETTE;

export function buildPageBaseline(
  slug: PageSlug,
  initialPublished?: PageSnapshot | null,
): PageSnapshot {
  const defaults = {
    ...createDefaultSnapshot(slug),
    theme: DEFAULT_THEME,
  } as PageSnapshot;

  if (!initialPublished) return defaults;

  return {
    ...mergeSnapshots(defaults, initialPublished),
    theme: { ...DEFAULT_THEME, ...initialPublished.theme },
    sectionBackgrounds: {
      ...getSectionBackgroundsForSlug(slug),
      ...defaults.sectionBackgrounds,
      ...initialPublished.sectionBackgrounds,
    },
  } as PageSnapshot;
}
