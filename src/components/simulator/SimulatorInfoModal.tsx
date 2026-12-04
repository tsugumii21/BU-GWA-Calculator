import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

import { useAccessibleDialog } from '../../hooks/useAccessibleDialog';

export type SimulatorTopic = 'what-if' | 'allocator' | 'trend';
interface HelpProps { isOpen: boolean; onClose: () => void; initialTopic?: SimulatorTopic }
const topics: { value: SimulatorTopic; label: string }[] = [
  { value: 'what-if', label: 'Estimates & goals' }, { value: 'allocator', label: 'Plan by course' }, { value: 'trend', label: 'Recorded history' },
];

function HelpContent({ topic }: { topic: SimulatorTopic }) {
  if (topic === 'allocator') return <>
    <section>
      <h3>Build your course plan</h3>
      <p>Enter units and expected grades. Course names are optional. Use 1.00–3.00 in 0.10 steps, or 4.00 and 5.00.</p>
      <ul>
        <li><strong>Explore expected grades.</strong> Enter a grade for every course with credit units.</li>
        <li><strong>Plan toward a goal.</strong> Leave unknown grades blank. The solver shows the average needed across those units.</li>
        <li><strong>Import ungraded courses.</strong> Bring in blank-grade rows from one saved semester. Grades you already recorded count once.</li>
      </ul>
    </section>
    <section>
      <h3>Read the required average</h3>
      <p>An average such as 1.45 can come from a mix of valid course grades. Choose your own grade for each course.</p>
      <p>Ask your college how INC, DRP, repeats, and transfer credits apply to your record.</p>
    </section>
  </>;
  if (topic === 'trend') return <>
    <section>
      <h3>Semester and cumulative GWA</h3>
      <dl>
        <div><dt>Semester GWA</dt><dd>Numeric grades from that semester only.</dd></div>
        <div><dt>Cumulative GWA</dt><dd>Weighted points divided by graded units across all saved semesters up to that row.</dd></div>
      </dl>
    </section>
    <section>
      <h3>Read the chart and table</h3>
      <p>History shows saved grades only. The chart uses the full 1.00–5.00 scale, with lower numbers indicating better grades.</p>
      <p>Use the table for exact averages and graded units. Academic standing and honors have additional requirements.</p>
    </section>
  </>;
  return <>
    <section>
      <h3>Choose how far ahead to plan</h3>
      <p><strong>Next semester</strong> covers one term. <strong>Remaining degree</strong> covers all additional graded coursework you enter. Use your own remaining graded units, since curriculum credits and graded units can differ.</p>
    </section>
    <section>
      <h3>Choose an estimate or a goal</h3>
      <dl>
        <div><dt>What if I earn these grades?</dt><dd>Combine saved grades with your expected future grades.</dd></div>
        <div><dt>What grades do I need?</dt><dd>Work backward from your target. Choose overall GWA to include your saved record or a semester average for the term you are planning. Grades already recorded in an imported semester count once.</dd></div>
      </dl>
      <p className="plan-help-formula"><strong>Projected cumulative GWA</strong><br />(saved points + future points) ÷ (saved graded units + future graded units)</p>
    </section>
    <section>
      <h3>Read your estimate</h3>
      <p>On BU’s scale, 1.00 is best and 3.00 is passing. Averages above 3.00 can include conditional or failing grades.</p>
      <p>If a goal is unreachable, try different grade assumptions, a different target, or more planned units.</p>
    </section>
  </>;
}

export function SimulatorInfoModal({ isOpen, onClose, initialTopic = 'what-if' }: HelpProps) {
  const [topic, setTopic] = useState(initialTopic);
  const dialogRef = useAccessibleDialog(isOpen, onClose);
  useEffect(() => { if (isOpen) setTopic(initialTopic); }, [isOpen, initialTopic]);
  if (!isOpen) return null;
  return <div className="modal-overlay plan-dialog-overlay" onClick={onClose}>
    <div className="modal-content v2-info-dialog plan-help-dialog" role="dialog" aria-modal="true" aria-labelledby="sim-info-modal-title" ref={dialogRef} onClick={event => event.stopPropagation()}>
      <div className="modal-header"><div><h2 id="sim-info-modal-title">How grade planning works</h2><p>Understand the inputs, scope and result.</p></div><button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close planner help"><X size={22} /></button></div>
      <div className="plan-help-topics" role="group" aria-label="Planner help topics">{topics.map(item => <button type="button" key={item.value} aria-pressed={topic === item.value} onClick={() => setTopic(item.value)}>{item.label}</button>)}</div>
      <div className="modal-body plan-topic-body"><HelpContent topic={topic} /><p className="plan-help-notice">These are planning estimates. Bicol University’s Office of the University Registrar determines final grades and award eligibility.</p></div>
      <div className="modal-footer"><button type="button" className="plan-primary" onClick={onClose}>Back to my plan</button></div>
    </div>
  </div>;
}

export function SimulatorActionDialog({ action, onClose, onConfirm }: { action: 'reset' | 'review' | null; onClose: () => void; onConfirm: () => void }) {
  const dialogRef = useAccessibleDialog(action !== null, onClose);
  if (action === null) return null;
  return <div className="modal-overlay plan-dialog-overlay" onClick={onClose}>
    <div className="modal-content v2-info-dialog plan-help-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="plan-action-title" onClick={event => event.stopPropagation()}>
      <div className="modal-header"><h2 id="plan-action-title">{action === 'reset' ? 'Reset this scenario?' : 'Use your updated record?'}</h2><button type="button" className="modal-close-btn" aria-label="Close scenario dialog" onClick={onClose}><X size={22} /></button></div>
      <div className="modal-body"><p>{action === 'reset' ? 'This clears the current planning horizon’s assumptions. Your other scenario and saved academic grades stay intact.' : 'Recalculate from the current saved grades. Imported courses that now have grades or were removed will leave this future plan. Changed imported rows are refreshed with blank assumptions. Manual rows and unchanged imported assumptions stay.'}</p></div>
      <div className="modal-footer"><button type="button" onClick={onClose} data-dialog-initial-focus>Keep my plan</button><button type="button" className="plan-primary" onClick={onConfirm}>{action === 'reset' ? 'Reset scenario' : 'Use updated record'}</button></div>
    </div>
  </div>;
}
