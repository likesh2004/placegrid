import csCore from '../data/csCore.json';
import QuizBank from '../components/QuizBank';

const SECTIONS = [
  { id: 'all', label: 'All' },
  { id: 1, label: 'DBMS & SQL' },
  { id: 2, label: 'Operating Systems' },
  { id: 3, label: 'Computer Networks' },
  { id: 4, label: 'OOP & System Design' },
];

export default function CsCore() {
  return (
    <QuizBank
      title="CS Core Fundamentals"
      subtitle="100 explained MCQs across DBMS & SQL, Operating Systems, Computer Networks, and OOP & System Design."
      data={csCore}
      storageKey="placegrid_cs_core_best_scores"
      groupKey="section"
      groupLabelKey="sectionName"
      groups={SECTIONS}
      defaultMinutes={90}
    />
  );
}
