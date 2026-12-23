import technical from '../data/technical.json';
import QuizBank from '../components/QuizBank';

const SECTIONS = [
  { id: 'all', label: 'All' },
  { id: 1, label: 'Programming Logic' },
  { id: 2, label: 'DSA' },
  { id: 3, label: 'Software Engineering' },
  { id: 4, label: 'Modern Engineering' },
];

export default function TechnicalAssessment() {
  return (
    <QuizBank
      title="Technical Assessment"
      subtitle="100 balanced MCQs across Programming Logic, DSA, Software Engineering, and Modern Engineering."
      data={technical}
      storageKey="placegrid_tech_best_scores"
      groupKey="section"
      groupLabelKey="sectionName"
      groups={SECTIONS}
      defaultMinutes={60}
    />
  );
}
