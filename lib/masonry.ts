/**
 * Ordering photographs so a CSS `columns` masonry comes out level.
 *
 * `columns` fills greedily and balances only roughly. That is fine for a run of similar
 * frames, but these are supplied photographs: a 0.57 portrait is three times the height of
 * a 1.78 group shot at the same width, and in source order one column ends several hundred
 * pixels below its neighbours.
 *
 * So the frames are assigned to columns here first — tallest first, each onto whichever
 * column is currently shortest (longest-processing-time first, which is the standard
 * approximation for this) — and handed back column by column. The browser then finds its
 * break points exactly where the columns are already even.
 *
 * Purely a visual concern: a gallery has no meaningful reading order, and nothing is added,
 * dropped or cropped. Only the sequence changes.
 */
export interface Proportioned {
  width: number;
  height: number;
}

/** Roughly how tall a frame is drawn, relative to the column width, plus its caption. */
const CAPTION = 0.12;

export function balanceColumns<T extends Proportioned>(photos: T[], columns: number): T[] {
  // With no more frames than columns every column holds one, and order cannot matter.
  if (photos.length <= columns || columns < 2) return photos;

  const buckets: T[][] = Array.from({ length: columns }, () => []);
  const heights: number[] = new Array(columns).fill(0);

  const tallestFirst = [...photos].sort(
    (a, b) => b.height / b.width - a.height / a.width
  );

  for (const photo of tallestFirst) {
    let shortest = 0;
    for (let i = 1; i < columns; i++) {
      if (heights[i] < heights[shortest]) shortest = i;
    }
    buckets[shortest].push(photo);
    heights[shortest] += photo.height / photo.width + CAPTION;
  }

  return buckets.flat();
}
