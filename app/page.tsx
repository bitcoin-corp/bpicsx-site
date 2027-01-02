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
            <p className="bh-line">Make a picture.<br />Keep it yours.</p>
            <p className="lede">
              Ask for a picture or a greeting card, or mint your own photos. They&apos;re locked with your keys, and nothing
              goes public unless you choose Reveal.
            </p>
            <div className="ctas">
              <a className="btn btn-own" href={WALLET_BPICS_URL}>Make a picture</a>
              <a className="btn btn-ghost" href="#how">How it works</a>
              <a className="btn btn-gold" href={GET_WALLET_URL}>Get bWalletX</a>
            </div>
            <p className="hint">You make and pay for pictures inside bWalletX, which is free to get.</p>
          </div>
          <div className="bh-art">
            <BigB className="bh-s" />
            <div className="pic">
              <svg viewBox="0 0 392 300" role="img" aria-label="An example birthday card: a cake with three candles.">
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
              <p className="pic-t">Happy birthday, Mum <span>Example</span></p>
              <dl><dt>Made for</dt><dd>One person</dd><dt>Who can see it</dt><dd>Only you, until you Reveal it</dd></dl>
            </div>
          </div>
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <p className="kicker">How it works</p>
          <h2>Yours first. <span className="gld">Public only if you say so.</span></h2>
          <p className="sub">Everything happens inside your own wallet. This site is the shop window, not the studio.</p>
          <ol className="steps">
            <li className="lead"><h3>Ask for a picture or a card</h3><p>Describe what you want: a portrait, a scene, a birthday or thank-you card. It&apos;s made for you with safety-filtered AI models, and every result is checked before you see it.</p></li>
            <li><h3>Or mint your own photos</h3><p>Add your photos and art. They&apos;re scanned on upload, then minted on Bitcoin from your bWalletX, so you hold them.</p></li>
            <li><h3>Private by default</h3><p>Your pictures are encrypted to your keys. Nobody else can open them, us included.</p></li>
            <li><h3>Reveal when you want</h3><p>Choose Reveal to make a picture public. It&apos;s checked again, and only then can it appear in the gallery.</p></li>
            <li><h3>Pay in bitcoin</h3><p>You pay from your own bWalletX. No card, no account, no subscription.</p></li>
          </ol>
          <p className="note"><b>We never publish for you.</b> A picture becomes public only when you choose Reveal and it passes review.</p>
        </div>
      </section>

      <section id="what">
        <div className="wrap">
          <p className="kicker">What you can make</p>
          <h2>Three things, one wallet.</h2>
          <div className="pair">
            <div className="me"><b>AI pictures</b><i>Made for you</i><p>Pictures made to your description, from filtered models only.</p></div>
            <div><b>Greeting cards</b><i>Birthdays, thanks, any day</i><p>A card made for one person, sent from your wallet.</p></div>
            <div><b>Your photos</b><i>Minted by you</i><p>Put your own photos and art on chain, encrypted until you choose otherwise.</p></div>
          </div>
        </div>
      </section>

      <section id="safety">
        <div className="wrap">
          <p className="kicker">Safety</p>
          <h2>Checked before anything is seen.</h2>
          <p className="sub">Uploads are scanned before they&apos;re encrypted. Generated pictures are checked before they can be revealed. Sexual content involving minors is never allowed, and anything can be reported.</p>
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
