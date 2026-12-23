import aptitudeMcqs from './aptitudeMcqs.json';
import technical from './technical.json';
import aiLiteracy from './aiLiteracy.json';
import { shuffle, shuffleQuestions } from '../utils/quiz.js';

export const EXAM_PRESETS = [
  { id: 'sprint', label: 'Sprint', perSection: 10, minsPerSection: 10, totalQuestions: 30, totalMinutes: 30 },
  { id: 'half', label: 'Half Mock', perSection: 15, minsPerSection: 20, totalQuestions: 45, totalMinutes: 60 },
  { id: 'full', label: 'Full Mock', perSection: 30, minsPerSection: 40, totalQuestions: 90, totalMinutes: 120 },
];

export const EXAM_META = {
  totalQuestions: 90,
  totalMinutes: 120,
  sections: [
    { id: 'aptitude', name: 'Aptitude, Reasoning & Verbal' },
    { id: 'technical', name: 'Technical Assessment' },
    { id: 'ai-literacy', name: 'AI Literacy' },
  ],
};

function pickBalanced(list, key, count) {
  const groups = {};
  list.forEach((item) => {
    const k = item[key];
    groups[k] = groups[k] || [];
    groups[k].push(item);
  });
  const keys = shuffle(Object.keys(groups));
  const base = Math.floor(count / keys.length);
  const extra = count % keys.length;
  const picked = [];
  keys.forEach((k, i) => {
    picked.push(...shuffle(groups[k]).slice(0, base + (i < extra ? 1 : 0)));
  });
  return shuffleQuestions(picked);
}

export function buildMockExam(presetId = 'full') {
  const preset = EXAM_PRESETS.find((p) => p.id === presetId) || EXAM_PRESETS[2];
  const n = preset.perSection;
  const time = preset.minsPerSection * 60;

  return [
    {
      id: 'aptitude',
      name: 'Aptitude, Reasoning & Verbal',
      time,
      questions: pickBalanced(aptitudeMcqs, 'category', n).map((q, i) => ({
        ...q,
        id: `apt-${i + 1}`,
        tag: q.category,
      })),
    },
    {
      id: 'technical',
      name: 'Technical Assessment',
      time,
      questions: pickBalanced(technical, 'section', n).map((q, i) => ({
        ...q,
        id: `tech-${i + 1}`,
        tag: q.sectionName,
      })),
    },
    {
      id: 'ai-literacy',
      name: 'AI Literacy',
      time,
      questions: pickBalanced(aiLiteracy, 'pillar', n).map((q, i) => ({
        ...q,
        id: `ai-${i + 1}`,
        tag: q.pillarName,
      })),
    },
  ];
}
