import { useEffect, useState } from 'react';
import { apiFetch } from '../utils/api';
import QuizBank from '../components/QuizBank';

const PILLARS = [
  { id: 'all', label: 'All Topics' },
  { id: 1, label: 'AI Foundations' },
  { id: 2, label: 'Prompting & Tools' },
  { id: 3, label: 'RAG & Agents' },
  { id: 4, label: 'Responsible AI' },
];

const SETS = [
  { id: 'all', label: 'Combined' },
  { id: 'bank', label: 'Practice Bank' },
  { id: 'core', label: 'Core Mock' },
  { id: 'hard', label: 'Hard v2' },
  { id: 'v3', label: 'Scenario v3' },
];

export default function AiLiteracy() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    apiFetch('/api/data/ai-literacy').then(setData).catch((e) => setErr(e.message));
  }, []);

  if (err) return <div className="container" style={{ padding: 24 }}><p className="muted">Failed to load: {err}</p></div>;
  if (!data) return <div className="container" style={{ padding: 24 }}><p className="muted">Loading questions...</p></div>;

  return (
    <QuizBank
      title="AI Literacy Studio"
      subtitle="160 MCQs combining Practice Bank (100), Core Mock (20), Hard v2 (20), and Scenario v3 (20) across 4 pillars."
      source="AI Literacy"
      data={data}
      storageKey="placegrid_ai_best_scores"
      groupKey="pillar"
      groupLabelKey="pillarName"
      groups={PILLARS}
      tiers={SETS}
      tierKey="set"
      defaultMinutes={130}
    />
  );
}
