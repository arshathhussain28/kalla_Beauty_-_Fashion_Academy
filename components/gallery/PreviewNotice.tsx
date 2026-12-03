/**
 * Shown above the gallery whenever it is running as an unpublished preview. It is
 * deliberately plain and loud: anyone looking at this page should be able to tell at a
 * glance that these photographs are not live, without having to read the code.
 */
export function PreviewNotice() {
  return (
    <aside
      role="note"
      aria-label="Publication status"
      className="border-b border-wine/30 bg-wine px-6 py-4 text-cream lg:px-12"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-1">
        <p className="text-descriptor font-semibold uppercase tracking-[0.3em] text-rose-light">
          Development preview — not published
        </p>
        <p className="max-w-3xl text-small leading-relaxed text-cream/90">
          These photographs show identifiable students and guests. They are visible on this
          local preview only: the page is not built into the live site, the files are not in
          the repository, and nothing here is on the internet. Publication waits on the
          academy&apos;s written permission from the people in the photographs.
        </p>
      </div>
    </aside>
  );
}
