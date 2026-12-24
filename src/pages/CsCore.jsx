import { useEffect, useState } from 'react';
import { apiFetch } from '../utils/api';
import QuizBank from '../components/QuizBank';

const SECTIONS = [
  { id: 'all', label: 'All' },
  { id: 1, label: 'DBMS & SQL' },
  { id: 2, label: 'Operating Systems' },
  { id: 3, label: 'Computer Networks' },
  { id: 4, label: 'OOP & System Design' },
];

export default function CsCore() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    apiFetch('/api/data/cs-core').then(setData).catch((e) => setErr(e.message));
  }, []);

  if (err) return <div className="container" style={{ padding: 24 }}><p className="muted">Failed to load: {err}</p></div>;
  if (!data) return <div className="container" style={{ padding: 24 }}><p className="muted">Loading questions...</p></div>;

  return (
    <QuizBank
      title="CS Core Fundamentals"
      subtitle="100 explained MCQs across DBMS & SQL, Operating Systems, Computer Networks, and OOP & System Design."
      source="CS Core"
      data={data}
      storageKey="placegrid_cs_core_best_scores"
      groupKey="section"
      groupLabelKey="sectionName"
      groups={SECTIONS}
      defaultMinutes={90}
    />
  );
}
