import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { WALLET_BPICS_URL, fetchFeed, formatSats, previewUrl } from '@/lib/bpics';

export const metadata: Metadata = {
  title: 'Public gallery',
  description: 'The public gallery on bPicsX. It opens when safety scanning is switched on.',
  alternates: { canonical: '/gallery' },
};
export const revalidate = 60;

const short = (k: string) => (k.length > 14 ? `${k.slice(0, 8)}…${k.slice(-4)}` : k);

export default async function Gallery() {
  const { items, open, error } = await fetchFeed();
  return (
    <div className="wrap page">
      <p className="eyebrow">bPicsX · public gallery</p>
      <h1>Revealed <span>by their owners.</span></h1>
      <p className="lede">This is where pictures will appear when their owners choose to make them public and they pass review.</p>

      {items.length === 0 ? (
        <div className="empty" role="status">
          <b>{open && !error ? 'Nothing revealed yet' : 'The gallery opens soon'}</b>
          {open && !error
            ? 'When someone reveals a picture and it passes review, it shows up here.'
            : 'It opens when automatic safety scanning is switched on. Until then, this site shows no pictures.'}
          <div className="ctas" style={{ justifyContent: 'center', marginTop: 24 }}>
            <a className="btn btn-gold" href={WALLET_BPICS_URL}>Open bPics in bWalletX</a>
          </div>
        </div>
      ) : (
        <div className="grid">
          {items.map((it, i) => (
            <figure className="item" key={it.id}>
              <div className="img">
                <Image src={previewUrl(it.id)} alt={it.title || 'Untitled picture'} fill sizes="(max-width:600px) 100vw, 280px" priority={i < 4} unoptimized />
              </div>
              <figcaption>
                <b>{it.title || 'Untitled'}</b>
                <span className="by">by {it.paymail || short(it.creator_key)}</span>
                <span className="row">
                  <span>{formatSats(it.price_sats)}</span>
                  <Link className="report" href={`/report?item=${encodeURIComponent(it.id)}`} rel="nofollow">Report</Link>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
      <p className="hint">See something wrong? See <Link href="/report">how to report it</Link>, or read the <Link href="/policy">safety policy</Link>.</p>
    </div>
  );
}
