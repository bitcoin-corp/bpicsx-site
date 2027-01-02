import Link from 'next/link';
import { GET_WALLET_URL, WALLET_BPICS_URL } from '@/lib/bpics';

/** The family's b. Decoration only. */
function BigB({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="27 12 66 93" aria-hidden="true" focusable="false"><path fill="currentColor" fillRule="evenodd" d="M45 12V42.6A33 33 0 1 1 27 72V30ZM60 57a15 15 0 1 0 0 30a15 15 0 0 0 0-30Z" /></svg>
  );
}

export default function Home() {
  return (
    <>
      <section className="bh">
        <BigB className="bh-b" />
        <div className="bh-in">
          <div>
            <h1 aria-label="bPicsX"><BigB /><span>PicsX</span></h1>
            <p className="bh-line">Your pictures.<br />Locked to you.</p>
            <p className="lede">
              Mint your own photos and art from bWalletX, privately. They&apos;re locked with your keys, so nobody else can
              open them, us included.
            </p>
            <div className="ctas">
              <a className="btn btn-own" href={WALLET_BPICS_URL}>Mint a picture</a>
              <a className="btn btn-ghost" href="#how">How it works</a>
              <a className="btn btn-gold" href={GET_WALLET_URL}>Get bWalletX</a>
            </div>
            <p className="hint">It all happens inside bWalletX, which is free to get.</p>
          </div>
          <div className="bh-art">
            <BigB className="bh-s" />
            <div className="pic">
              <svg viewBox="0 0 392 300" role="img" aria-label="An example picture: a birthday cake with three candles.">
                <rect width="392" height="300" fill="#FBD3E4" />
                <circle cx="196" cy="128" r="104" fill="#FFF1F6" />
                <rect y="238" width="392" height="62" fill="#EC4899" />
                <g fill="#F9A8D0"><circle cx="48" cy="54" r="7" /><circle cx="338" cy="40" r="5" /><circle cx="356" cy="122" r="8" /><circle cx="34" cy="150" r="5" /></g>
                <g fill="#F5B800"><rect x="70" y="92" width="12" height="5" rx="2" transform="rotate(30 76 94)" /><rect x="312" y="82" width="12" height="5" rx="2" transform="rotate(-35 318 84)" /><rect x="84" y="28" width="12" height="5" rx="2" transform="rotate(-20 90 30)" /><rect x="290" y="186" width="12" height="5" rx="2" transform="rotate(20 296 188)" /></g>
                <g fill="#EC4899"><rect x="150" y="82" width="10" height="42" rx="3" /><rect x="191" y="74" width="10" height="50" rx="3" /><rect x="232" y="82" width="10" height="42" rx="3" /></g>
                <g fill="#F5B800"><path d="M155 54c8 11 8 22 0 24c-8-2-8-13 0-24Z" /><path d="M196 46c8 11 8 22 0 24c-8-2-8-13 0-24Z" /><path d="M237 54c8 11 8 22 0 24c-8-2-8-13 0-24Z" /></g>
                <rect x="126" y="120" width="140" height="52" rx="12" fill="#7A1746" />
                <path d="M126 132a12 12 0 0 1 12-12h116a12 12 0 0 1 12 12v10c-9 14-20 14-28 0c-9 16-20 16-28 0c-9 14-20 14-28 0c-9 16-20 16-28 0c-9 14-20 14-28 0Z" fill="#FFF" />
                <rect x="98" y="168" width="196" height="62" rx="12" fill="#9D1F5A" />
                <path d="M98 180a12 12 0 0 1 12-12h172a12 12 0 0 1 12 12v10c-10 15-23 15-33 0c-10 17-22 17-32 0c-10 15-23 15-33 0c-10 17-22 17-32 0c-10 15-23 15-33 0c-10 17-23 17-33 0Z" fill="#F9A8D0" />
                <rect x="76" y="228" width="240" height="14" rx="7" fill="#FFF" />
              </svg>
              <p className="pic-t">Mum’s birthday <span>Example</span></p>
              <dl><dt>Locked with</dt><dd>Your keys</dd><dt>Who can see it</dt><dd>Only you</dd></dl>
            </div>
          </div>
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <p className="kicker">How it works</p>
          <h2>Yours first. <span className="gld">And only yours.</span></h2>
          <p className="sub">Everything happens inside your own wallet. This site is the shop window.</p>
          <ol className="steps">
            <li className="lead"><h3>Add a picture</h3><p>Pick one of your own photos or pieces of art in bWalletX.</p></li>
            <li><h3>Keep it private</h3><p>Choose private, and it&apos;s encrypted to your keys on your own device before it goes anywhere.</p></li>
            <li><h3>Mint it on Bitcoin</h3><p>You see the cost before you sign. Then it&apos;s dated, and it&apos;s in your wallet.</p></li>
          </ol>
          <p className="note"><b>There&apos;s no public gallery yet.</b> It opens when automatic safety scanning is switched on, and not before.</p>
        </div>
      </section>

      <section id="safety">
        <div className="wrap">
          <p className="kicker">Safety</p>
          <h2>Sexual content involving anyone under 18 is never allowed.</h2>
          <p className="sub">Automatic scanning isn&apos;t switched on yet, so this site shows no public pictures. Anybody can report a picture, without signing in.</p>
          <div className="ctas" style={{ marginTop: 32 }}>
            <Link className="btn btn-ghost" href="/policy">Read the safety policy</Link>
            <Link className="btn btn-ghost" href="/report">Report a picture</Link>
          </div>
        </div>
      </section>

      <section id="get">
        <div className="wrap">
          <p className="kicker">Start</p>
          <h2>bPics lives in bWalletX.</h2>
          <p className="sub">Open the wallet and tap bPics on the Mint page.</p>
          <div className="ctas" style={{ marginTop: 32 }}>
            <a className="btn btn-gold" href={WALLET_BPICS_URL}>Open bPics in bWalletX</a>
            <a className="btn btn-ghost" href={GET_WALLET_URL}>Get bWalletX</a>
          </div>
        </div>
      </section>
    </>
  );
}
