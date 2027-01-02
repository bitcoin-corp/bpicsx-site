import type { Metadata } from 'next';
import Link from 'next/link';
import ReportForm from './ReportForm';
import { API_BASE, isOutpoint } from '@/lib/bpics';

export const metadata: Metadata = { title: 'Report a picture', robots: { index: false } };

export default async function Report({ searchParams }: { searchParams: Promise<{ item?: string }> }) {
  const { item } = await searchParams;
  const id = typeof item === 'string' && isOutpoint(item.toLowerCase()) ? item.toLowerCase() : '';
  return (
    <div className="wrap page">
      <p className="eyebrow">bPicsX · report</p>
      <h1>Report <span>a picture.</span></h1>
      <p className="lede">Tell us what&apos;s wrong. You don&apos;t need to sign in. If a child is in immediate danger, call 999.</p>
      <ReportForm initialItem={id} apiBase={API_BASE} />
      <p className="hint">How we handle reports: <Link href="/policy#report">safety policy</Link>.</p>
    </div>
  );
}
