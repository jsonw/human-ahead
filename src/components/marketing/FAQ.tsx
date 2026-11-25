import { Plus } from "lucide-react";

export type FaqItem = { q: string; a: string };

/**
 * Native <details> accordion in a divided list on a white `surface`:
 * accessible, no JS, visible to crawlers. The plus rotates into a cross when open.
 */
export function FAQ({ items }: { items: FaqItem[]; columns?: 1 | 2 }) {
  return (
    <ul className="surface divide-y divide-line px-5 sm:px-7">
      {items.map((item) => (
        <li key={item.q}>
          <details className="group [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-[17px] leading-6 font-medium text-fg outline-none focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              {item.q}
              <span aria-hidden className="flex size-6 shrink-0 items-center justify-center text-fg/60 transition-transform duration-200 group-open:rotate-45">
                <Plus className="size-4" strokeWidth={2} />
              </span>
            </summary>
            <p className="pb-6 text-[15px] leading-7 text-fg-muted">{item.a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
