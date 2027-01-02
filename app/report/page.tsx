import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Report a picture', robots: { index: false } };

// The report form is off until bit-sign stores a report about any picture and tells a person (CTO, 2 Jan 2027).
// ReportForm.tsx and /api/report are kept for then.
export default function Report() {
  return (
    <div className="wrap page prose">
      <p className="eyebrow">bPicsX · report</p>
      <h1>Report <span>a picture.</span></h1>
      <div className="rule"><p><strong>If someone is in danger, call the police.</strong> In the UK, call 999.</p></div>

      <h2>Child abuse images</h2>
      <p>Don&apos;t download, screenshot or forward them. Report them straight to the people who can act:</p>
      <ul>
        <li>UK: the Internet Watch Foundation at <a href="https://report.iwf.org.uk">report.iwf.org.uk</a>, or CEOP at <a href="https://www.ceop.police.uk/Safety-Centre/">ceop.police.uk</a></li>
        <li>US: the NCMEC CyberTipline at <a href="https://report.cybertip.org">report.cybertip.org</a></li>
      </ul>

      <h2>Anything else</h2>
      <p>Email <a href="mailto:support@bwalletx.com?subject=Report%20a%20picture">support@bwalletx.com</a>. Say where you saw the picture and what&apos;s wrong with it. Please don&apos;t attach the picture.</p>
      <p className="hint">Our rules: <Link href="/policy">safety policy</Link>.</p>
    </div>
  );
}
