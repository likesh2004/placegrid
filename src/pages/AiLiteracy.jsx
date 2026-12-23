import aiLiteracy from '../data/aiLiteracy.json';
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
];

export default function AiLiteracy() {
  return (
    <QuizBank
      title="AI Literacy Studio"
      subtitle="140 MCQs combining Practice Bank (100), Core Mock (20), and Hard v2 (20) across 4 pillars."
      data={aiLiteracy}
      storageKey="placegrid_ai_best_scores"
      groupKey="pillar"
      groupLabelKey="pillarName"
      groups={PILLARS}
      tiers={SETS}
      tierKey="set"
      defaultMinutes={105}
    />
  );
}
