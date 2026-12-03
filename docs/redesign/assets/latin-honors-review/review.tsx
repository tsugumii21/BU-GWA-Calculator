import { useState } from 'react';

import { createRoot } from 'react-dom/client';

import '/index.css';
import { CalculationDialog } from '/components/dashboard/calculation-result';
import { buildCalculationReport } from '/core/calculation-report';
import summa from '/assets/mascot-references/results-latin-summa.svg';
import magna from '/assets/mascot-references/results-latin-magna-sash-medal.png';
import cumLaude from '/assets/mascot-references/results-latin-cum-laude.svg';

const RANKS = [
  { title: 'Summa Cum Laude', grade: '1.20', asset: summa },
  { title: 'Magna Cum Laude', grade: '1.40', asset: magna },
  { title: 'Cum Laude', grade: '1.60', asset: cumLaude },
] as const;
const THEMES = ['light', 'dark'] as const;
const RECORD_CASES = [
  { title: 'Cum Laude with partial coverage', grade: '1.60', requiredSemesters: '2' },
  { title: 'Outside the honors range', grade: '1.80' },
  { title: 'Record needs review', grade: '1.20', isUnderloaded: true },
  { title: 'Stale result', grade: '1.20', isCurrent: false },
] as const;

type Preview = { grade: string; requiredSemesters?: string; isCurrent?: boolean; isUnderloaded?: boolean };
type Theme = typeof THEMES[number];

function createPreviewReport(preview: Preview) {
  return buildCalculationReport([{
    id: 'artwork-preview',
    title: 'Synthetic semester',
    computed: true,
    underload: preview.isUnderloaded ?? false,
    subjects: [{ code: 'DEMO', name: 'Synthetic course', grade: preview.grade, units: 3 }],
  }], preview.requiredSemesters ? { regularSemesters: preview.requiredSemesters, creditUnits: '3' } : undefined);
}

/** Reviews the production result art using synthetic records held in memory. */
function ArtworkReview() {
  const [preview, setPreview] = useState<Preview | null>(null);
  const open = (result: Preview, theme: Theme) => {
    document.documentElement.dataset.theme = theme;
    setPreview(result);
  };
  return <>
    <main className="art-review">
      <h1>Latin Honors artwork</h1>
      <p>Each rank uses the same illustration in both themes. The synthetic rank previews have no curriculum targets.</p>
      {THEMES.map(theme => <section key={theme} aria-label={`${theme} theme`}>
        <h2>{theme === 'light' ? 'Light theme' : 'Dark theme'}</h2>
        <div className="preview-grid">{RANKS.map(rank => <figure className={`preview-${theme}`} key={rank.title}>
          <figcaption><strong>{rank.title}</strong></figcaption>
          <img src={rank.asset} alt={`${rank.title} mascot illustration`} width="960" height="600" />
          <button type="button" onClick={() => open(rank, theme)} aria-label={`Preview ${rank.title} in ${theme} theme`}>Preview result</button>
        </figure>)}</div>
      </section>)}
      <section aria-label="Record scenarios">
        <h2>Record scenarios</h2>
        <div className="fallbacks">{RECORD_CASES.map(item => <button type="button" key={item.title}
          onClick={() => open(item, document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')}>
          {item.title}
        </button>)}</div>
      </section>
    </main>
    {preview && <CalculationDialog report={createPreviewReport(preview)} mode="latin" scope="Synthetic semester"
      isCurrent={preview.isCurrent ?? true} isOpen onClose={() => setPreview(null)} />}
  </>;
}

createRoot(document.getElementById('review-root')!).render(<ArtworkReview />);
