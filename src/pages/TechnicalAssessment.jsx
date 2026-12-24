import { useEffect, useState } from 'react';
import { apiFetch } from '../utils/api';
import QuizBank from '../components/QuizBank';

const SECTIONS = [
  { id: 'all', label: 'All' },
  { id: 1, label: 'Programming Logic' },
  { id: 2, label: 'DSA' },
  { id: 3, label: 'Software Engineering' },
  { id: 4, label: 'Modern Engineering' },
];

export default function TechnicalAssessment() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    apiFetch('/api/data/technical').then(setData).catch((e) => setErr(e.message));
  }, []);

  if (err) return <div className="container" style={{ padding: 24 }}><p className="muted">Failed to load: {err}</p></div>;
  if (!data) return <div className="container" style={{ padding: 24 }}><p className="muted">Loading questions...</p></div>;

  return (
    <QuizBank
      title="Technical Assessment"
      subtitle="100 balanced MCQs across Programming Logic, DSA, Software Engineering, and Modern Engineering."
      source="Technical"
      data={data}
      storageKey="placegrid_tech_best_scores"
      groupKey="section"
      groupLabelKey="sectionName"
      groups={SECTIONS}
      defaultMinutes={60}
    />
  );
}
