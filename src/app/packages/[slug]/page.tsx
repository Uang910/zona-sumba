import type { Metadata } from 'next';
import React from 'react';
import { notFound } from 'next/navigation';
import { getPackageBySlug, tourPackages } from '@/data/packages';
import { PackageDetailClient } from '@/components/PackageDetailClient';

export function generateStaticParams() {
  return tourPackages.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) {
    return { title: 'Paket Tidak Ditemukan' };
  }
  return {
    title: `${pkg.title.id} — ${pkg.durationLabel.id}`,
    description: `${pkg.subtitle.id}. Cek itinerary harian, fasilitas include/exclude, hitung estimasi biaya IDR/USD, dan booking via WhatsApp.`,
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) {
    notFound();
  }
  return <PackageDetailClient pkg={pkg} />;
}
