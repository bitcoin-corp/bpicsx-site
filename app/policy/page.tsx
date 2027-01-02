import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Safety policy',
  description: 'The bPicsX safety rule, what is and isn’t switched on today, and how to report a picture.',
  alternates: { canonical: '/policy' },
};

export default function Policy() {
  return (
    <div className="wrap page prose">
      <p className="eyebrow">bPicsX · safety policy</p>
      <h1>Safety, <span>in plain words.</span></h1>
      <div className="rule"><p><strong>No sexual content involving anyone under 18. Ever.</strong> That includes AI-made pictures: UK law treats them the same as real ones, and so do we.</p></div>

      <h2>What isn&apos;t switched on yet</h2>
      <ul>
        <li><strong>Automatic scanning is not switched on yet.</strong> Photos people mint from their own wallet are not checked against lists of known abuse images today.</li>
        <li>Until it is on, this site has no public gallery and shows nobody&apos;s pictures.</li>
        <li>A picture minted as private is encrypted to its owner&apos;s keys on their device. We can&apos;t open it.</li>
      </ul>

      <h2>Before the gallery opens</h2>
      <ul>
        <li>Every picture will be checked against lists of known child-abuse images before it can be shown here.</li>
        <li>Anything flagged will be looked at by a person.</li>
      </ul>

      <h2 id="report">How to report</h2>
      <ul>
        <li>Email <a href="mailto:support@bwalletx.com?subject=Report%20a%20picture">support@bwalletx.com</a>, or see <Link href="/report">how to report a picture</Link>.</li>
        <li>If a child is in immediate danger, call 999. In the UK you can also report child sexual abuse images to the Internet Watch Foundation at <a href="https://report.iwf.org.uk">report.iwf.org.uk</a>.</li>
      </ul>

      <h2>What this site does</h2>
      <p>This site explains bPicsX and how to report a picture. Minting and paying happen inside your own bWalletX.</p>
    </div>
  );
}
