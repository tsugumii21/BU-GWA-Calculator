import { useState, type ReactNode } from 'react';
import type { CalculationMode, buildCalculationReport } from '../../core/calculation-report';
import { TERM_HONOR_THRESHOLDS } from '../../core/constants';
import { DialogFrame } from '../modals/dialog-frame';
import { LatinCalculationDetails, LATIN_UNOFFICIAL_NOTICE, UNOFFICIAL_NOTICE } from './calculation-result';

// Verified against the bundled 2019 handbook; printed and PDF pages are distinct.
const HANDBOOK_REFERENCES = {
  average: 'Grading System, printed p. 18 / PDF p. 28',
  term: 'Scholarship General Policies & Academic Distinctions, printed pp. 31–32 / PDF pp. 41–42',
  latin: 'Graduation with Honors, printed pp. 20–21 / PDF pp. 30–31',
  standing: 'Scholastic Deficiency, printed p. 15 / PDF p. 25',
  units: 'Graduation with Honors: curriculum load, printed p. 21 / PDF p. 31',
} as const;
const HANDBOOK_URL = 'https://bicol-u.edu.ph/wp-content/uploads/2024/05/492555631-BU-Student-Handbook.pdf';

/** Mode-scoped explanations; these dialogs never evaluate or mutate records. */
export function CalculatorHelp({ mode, report, isCurrent, children }: {
  mode: CalculationMode;
  report: ReturnType<typeof buildCalculationReport>;
  isCurrent: boolean;
  children?: (open: (topic: string) => void) => ReactNode;
}) {
  const [topic, setTopic] = useState<string | null>(null);
  const isTerm = mode === 'gwa';
  const scope = isTerm ? 'the selected semester' : 'all semesters in your record';
  const topics = {
    average: { title: isTerm ? 'Semester GWA' : 'Cumulative GWA & Latin honors', content: isTerm ? <>
      <section>
        <h3>How GWA is calculated</h3>
        <p>The calculation uses final numeric course grades with positive credit units from {scope}.</p>
        <p className="v2-latin-formula"><strong>GWA = Σ (grade × units) ÷ total graded units</strong></p>
        <p><strong>Worked example:</strong> A 1.20 in 3 units and a 1.80 in 1 unit yield (1.20 × 3 + 1.80 × 1) ÷ 4 = <strong>1.3500</strong>.</p>
      </section>
      <section>
        <h3>What affects your result</h3>
        <ul><li>Blank grades, INC and DRP are excluded from the average.</li><li>Only the selected semester contributes.</li><li>GWA displays four decimal places. Honors cutoffs use the unrounded value.</li></ul>
      </section>
    </> : <>
      {isCurrent ? <div className="v2-help-card"><strong>{report.latin.label}</strong><p>{report.latin.note}</p></div>
        : <p>Choose <strong>Compute Latin Honors</strong> to see your record’s calculation and result.</p>}
      <p className="v2-dialog-note">{LATIN_UNOFFICIAL_NOTICE}</p>
      <LatinCalculationDetails report={report} isCurrent={isCurrent} />
    </> },
    honors: { title: isTerm ? 'Semester honors (PL & DL)' : 'How Latin honors are calculated', content: isTerm ? <>
      <section>
        <h3>Semester GWA ranges</h3>
        <p>The calculator uses the unrounded GWA for semester recognition.</p>
        <dl className="v2-latin-ranges">
          <div><dt>{TERM_HONOR_THRESHOLDS.PRESIDENT.label} (PL)</dt><dd>1.0000 ≤ GWA ≤ {TERM_HONOR_THRESHOLDS.PRESIDENT.maxGPA.toFixed(4)}</dd></div>
          <div><dt>{TERM_HONOR_THRESHOLDS.DEAN.label} (DL)</dt><dd>{TERM_HONOR_THRESHOLDS.PRESIDENT.maxGPA.toFixed(4)} &lt; GWA ≤ {TERM_HONOR_THRESHOLDS.DEAN.maxGPA.toFixed(4)}</dd></div>
        </dl>
      </section>
      <section>
        <h3>Requirements for both honors</h3>
        <ul><li>No recorded numeric course grade above {TERM_HONOR_THRESHOLDS.PRESIDENT.maxSubjectGrade.toFixed(2)}.</li><li>Complete grades and the prescribed regular curriculum load. An officially dropped course can affect that load.</li></ul>
        <p>The calculator shows distinctions for regular semesters. Midyear still counts in the weighted average. Confirm official Midyear recognition with your college.</p>
      </section>
    </> : <><LatinCalculationDetails report={report} isCurrent={isCurrent} /><p className="v2-dialog-note">{LATIN_UNOFFICIAL_NOTICE}</p></> },
    standing: { title: isTerm ? 'Semester academic standing' : 'Academic standing across your record', content: <>
      <p>Review deficiencies in {scope}. A single semester cannot establish your official overall scholastic standing.</p>
      <section><h3>Good academic standing</h3><p>This summary indicates complete passing grades. PL/DL has its own criteria. Missing grades, INC, conditional grades and failures require review.</p></section>
      <section><h3>One failing subject</h3><p>The handbook reduces the next term’s load by one subject of equivalent units. Confirm the applicable restriction with your college.</p></section>
      <section><h3>Academic probation</h3><p>Two failing grades in one term lead to probation the following semester, with a maximum of 75% of the regular load. Passing all subjects during probation can remove it.</p></section>
      <section><h3>College review</h3><p>Three or more failing grades in one term, or a failing subject while on probation, require college review for dismissal. Conditional grades and INC are reviewed separately from final failures.</p><p>Failure counts are assessed per semester. Your college or Registrar confirms academic status, load restrictions and enrollment eligibility.</p></section>
    </> },
    units: { title: isTerm ? 'Semester credit units' : 'Total academic credit units', content: <>
      <p>Unit totals here refer to {scope}.</p>
      <section><h3>Graded units</h3><p>Positive units attached to valid numeric grades. The calculator uses them as the divisor in the GWA formula.</p></section>
      <section><h3>Recorded units</h3><p>Positive units entered, excluding DRP. Courses with pending or failing grades can count toward this total.</p></section>
      <section><h3>Officially earned credits</h3><p>BU verifies earned credits, degree completion and full-time status. The calculator reports entered unit totals.</p></section>
    </> },
  };
  const selected = topic ? topics[topic as keyof typeof topics] : null;
  const reference = topic === 'honors' ? HANDBOOK_REFERENCES[isTerm ? 'term' : 'latin'] : HANDBOOK_REFERENCES[topic as 'average' | 'standing' | 'units'];
  const isLatinExplanation = !isTerm && (topic === 'average' || topic === 'honors');
  return <div className="v2-calculator-help">
    {children ? children(setTopic) : <><span>Understand your {isTerm ? 'semester' : 'degree estimate'}</span>
    <div>{Object.entries(topics).map(([key, item]) => <button type="button" key={key} onClick={() => setTopic(key)} aria-haspopup="dialog"><span aria-hidden="true">ⓘ </span>{item.title}</button>)}</div></>}
    <DialogFrame isOpen={!!selected} title={selected?.title ?? ''} onClose={() => setTopic(null)}>
      {!isLatinExplanation && <a className={`v2-handbook-reference v2-reference-${topic}`} href={HANDBOOK_URL} target="_blank" rel="noreferrer"><i className="fa-solid fa-book" aria-hidden="true" /><span>BU Student Handbook: {reference}</span></a>}
      {isLatinExplanation ? selected?.content : <div className="v2-calculator-help-topics">{selected?.content}</div>}
      <p className="v2-reference-note">References identify the bundled Reprinted Version 2019 handbook and its PDF viewer pages. Confirm any newer policy and your official status with your college.</p>
      {!isLatinExplanation && <p className="v2-dialog-note">{UNOFFICIAL_NOTICE}</p>}
    </DialogFrame>
  </div>;
}
