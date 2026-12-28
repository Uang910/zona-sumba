'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { t } = useApp();

  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs">
      <Link
        href="/"
        className="inline-flex items-center gap-1 rounded-full px-2 py-1 font-medium text-ink-500 transition hover:bg-sand-200/70 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-sand-300/75 dark:hover:bg-[#1B2C30] dark:hover:text-teal-300"
      >
        <Home className="h-3.5 w-3.5" />
        <span>{t.nav.home}</span>
      </Link>

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            <ChevronRight
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-ink-400/70 dark:text-sand-300/45"
            />
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="rounded-full px-2 py-1 font-medium text-ink-500 transition hover:bg-sand-200/70 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-sand-300/75 dark:hover:bg-[#1B2C30] dark:hover:text-teal-300"
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className="truncate max-w-[220px] sm:max-w-xs px-2 py-1 font-bold text-ink-900 dark:text-sand-50"
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
