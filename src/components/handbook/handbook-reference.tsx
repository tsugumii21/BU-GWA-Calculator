import { useState } from 'react';
import { LEGACY_POLICY_ARTICLES as REFERENCES } from './legacy-policy-data';
import { LegacyPolicySections } from './legacy-policy-sections';
import { TermPolicyDialog } from '../modals/term-policy-dialog';

export const HANDBOOK_PDF = 'BU-Student-Handbook.pdf';
export const HANDBOOK_SOURCE = 'https://bicol-u.edu.ph/wp-content/uploads/2024/05/492555631-BU-Student-Handbook.pdf';


/** Indexed reading material separates existing summaries from verified source documents. */
export function HandbookReference() {
  const [policy, setPolicy] = useState<'midyear' | 'underload' | null>(null);
  return <>
    <section className="hb-source" aria-labelledby="hb-source-title"><h2 id="hb-source-title">Bicol University Student Handbook</h2><p>Reprinted Version 2019 · copyright 2015</p><div className="hb-links"><a className="hb-primary" href={HANDBOOK_PDF} target="_blank" rel="noreferrer">Read handbook PDF ↗</a><a href={HANDBOOK_SOURCE} target="_blank" rel="noreferrer">University source ↗</a></div><p className="hb-small">The summaries cover selected rules on grading, recognition, and course load. Citations list both the printed page and the PDF viewer page.</p></section>
    <nav className="hb-section-index" aria-label="Policy sections"><a href="#hb-grades">Grade ratings</a><a href="#hb-honors">Semester honors</a><a href="#hb-latin">Latin honors</a><a href="#hb-terms">Midyear &amp; underload</a><a href="#hb-articles">Article index</a><a href="#hb-review">Review notes</a></nav>
    <LegacyPolicySections onOpenPolicy={setPolicy}/>
    <section className="hb-card" id="hb-articles"><h2>Handbook article index</h2><p>Open a topic to read its summary and source. The maximum-residency reference still requires confirmation.</p>{REFERENCES.map(([title, reference, content]) => <details key={title}><summary>{title}<span>{reference}</span></summary><p>{content}</p></details>)}</section>
    <section className="hb-card hb-review" id="hb-review"><h2>Policy review notes</h2><ul><li><strong>Semester honors.</strong> PL and DL use distinct ranges and share a 2.4 subject-grade cap. The calculator compares the unrounded average.</li><li><strong>Course load.</strong> Use your curriculum to determine underload. A Midyear label alone cannot establish underload or an exemption.</li><li><strong>Degree requirements.</strong> The former 45/105/140-unit milestones do not apply universally. BU verifies degree completion, residence, and applicable rulings.</li><li><strong>Grade entry.</strong> The calculator accepts 4.0 as a conditional grade. The former 3.1–4.0 table range included ratings 3.1–3.9, which the calculator rejects.</li></ul><p>Confirm applicable policies and exceptions with your college or the University Registrar.</p></section>
    <TermPolicyDialog kind={policy ?? 'midyear'} isOpen={policy !== null} onClose={() => setPolicy(null)}/>
  </>;
}
