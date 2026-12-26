import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { EntryItem } from '../types';
import { getBase } from '../router';

interface EntryPageProps {
  collection: string;
  id: string;
}

/**
 * Full-entry view for /{collection}/{id}/ routes.
 *
 * The SSG shell contains the static article for crawlers and no-JS readers,
 * but React used to replace it with the catalogue and open PreviewModal. That
 * modal only holds verdict fields, so links to Getting Started / Use Cases /
 * Strengths appeared to do nothing. This view loads the full data file (the
 * list payload strips body_html) and renders the complete article.
 */
export const EntryPage: React.FC<EntryPageProps> = ({ collection, id }) => {
  const [item, setItem] = useState<EntryItem | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setItem(null);
    setError(false);

    fetch(`${getBase()}data/${collection}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const items: EntryItem[] = Array.isArray(data) ? data : data.items || [];
        const found = items.find((entry) => entry.id === id);
        if (found) {
          setItem(found);
          const title = found.name || found.title || found.id;
          document.title = `${title} · AI Arsenal`;
        } else {
          setError(true);
        }
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [collection, id]);

  const backHref = `${getBase()}${collection}/`;

  if (error) {
    return (
      <main className="min-h-screen bg-[var(--page)] text-[var(--ink)]">
        <div className="max-w-3xl mx-auto px-5 pt-8">
          <a href={backHref} className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 dark:text-sky-400 hover:underline">
            <ArrowLeft className="size-4" /> Back to {collection}
          </a>
        </div>
        <article className="ssg-entry">
          <h1>Entry not found</h1>
          <p>The entry “{id}” could not be loaded.</p>
        </article>
      </main>
    );
  }

  if (!item) {
    return (
      <main className="min-h-screen bg-[var(--page)] text-[var(--ink)]">
        <div className="max-w-3xl mx-auto px-5 pt-8">
          <a href={backHref} className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 dark:text-sky-400 hover:underline">
            <ArrowLeft className="size-4" /> Back to {collection}
          </a>
        </div>
        <article className="ssg-entry">
          <p role="status">Loading full entry…</p>
        </article>
      </main>
    );
  }

  const title = item.name || item.title || item.id;
  const lede = item.description || item.summary || '';

  return (
    <main className="min-h-screen bg-[var(--page)] text-[var(--ink)]">
      <div className="max-w-3xl mx-auto px-5 pt-8">
        <a href={backHref} className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 dark:text-sky-400 hover:underline">
          <ArrowLeft className="size-4" /> Back to {collection}
        </a>
      </div>
      <article className="ssg-entry">
        <h1>{title}</h1>
        {lede && <p className="ssg-lede">{lede}</p>}
        <div
          className="ssg-body"
          dangerouslySetInnerHTML={{
            __html: item.body_html || '<p>Full entry content is not available.</p>',
          }}
        />
      </article>
    </main>
  );
};

export default EntryPage;
