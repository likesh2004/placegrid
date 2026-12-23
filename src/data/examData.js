import { APTITUDE_MOCK_QUESTIONS } from './aptitudeMockQuestions.js';
import { TECH_QUESTIONS } from './technicalAssessmentQuestions.js';
import { AI_ALL_QUESTIONS } from './aiLiteracyQuestions.js';

export const EXAM_PRESETS = [
  {
    id: 'sprint',
    label: 'Sprint',
    subtitle: '30 Qs · 30 mins',
    countPerSection: 10,
    minutesPerSection: 10,
    totalQuestions: 30,
    totalMinutes: 30,
  },
  {
    id: 'half',
    label: 'Half Mock',
    subtitle: '45 Qs · 60 mins',
    countPerSection: 15,
    minutesPerSection: 20,
    totalQuestions: 45,
    totalMinutes: 60,
  },
  {
    id: 'full',
    label: 'Full Mock',
    subtitle: '90 Qs · 120 mins',
    countPerSection: 30,
    minutesPerSection: 40,
    totalQuestions: 90,
    totalMinutes: 120,
  },
];

export const EXAM_META = {
  totalQuestions: 90,
  totalMinutes: 120,
  sections: [
    { id: 'aptitude', name: 'Aptitude, Reasoning & Verbal', count: 30, time: 40 * 60 },
    { id: 'technical', name: 'Technical Assessment', count: 30, time: 40 * 60 },
    { id: 'ai-literacy', name: 'AI Literacy', count: 30, time: 40 * 60 },
  ],
};

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalizeAndShuffleOptions(rawOptions, correctIdx) {
  const indexed = rawOptions.map((opt, idx) => ({
    text: typeof opt === 'string' ? opt : opt.text,
    isAns: idx === correctIdx,
  }));
  const shuffled = shuffleArray(indexed);
  return {
    options: shuffled.map((item) => item.text),
    answer: shuffled.findIndex((item) => item.isAns),
  };
}

function pickStratified(items, groupKey, targetCount) {
  const groups = new Map();
  items.forEach((item) => {
    const key = item[groupKey];
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });

  const keys = shuffleArray(Array.from(groups.keys()));
  const base = Math.floor(targetCount / keys.length);
  const remainder = targetCount % keys.length;

  const picked = [];
  keys.forEach((key, idx) => {
    const take = base + (idx < remainder ? 1 : 0);
    const pool = shuffleArray(groups.get(key));
    picked.push(...pool.slice(0, take));
  });

  return shuffleArray(picked);
}

/**
 * Builds a fresh Mock Exam sampled across Aptitude, Technical Assessment,
 * and AI Literacy according to the selected preset (sprint | half | full),
 * with stratified topic coverage and shuffled A/B/C/D options.
 */
export function buildMockExam(presetId = 'full') {
  const preset = EXAM_PRESETS.find((p) => p.id === presetId) ?? EXAM_PRESETS[2];
  const perSection = preset.countPerSection;
  const secTime = preset.minutesPerSection * 60;

  const aptitudeSample = pickStratified(APTITUDE_MOCK_QUESTIONS, 'category', perSection).map((q, idx) => {
    const { options, answer } = normalizeAndShuffleOptions(q.options, q.answer);
    return {
      id: `apt-${idx + 1}`,
      sourceId: q.id,
      source: 'Aptitude',
      category: q.category,
      type: 'mcq',
      q: q.q,
      options,
      answer,
      explanation: q.explanation,
    };
  });

  const techSample = pickStratified(TECH_QUESTIONS, 'section', perSection).map((q, idx) => {
    const { options, answer } = normalizeAndShuffleOptions(q.options, q.answer);
    return {
      id: `tech-${idx + 1}`,
      sourceId: `T${q.id}`,
      source: 'Technical',
      category: q.sectionName,
      type: 'mcq',
      q: q.question,
      options,
      answer,
    };
  });

  const aiSample = pickStratified(AI_ALL_QUESTIONS, 'pillar', perSection).map((q, idx) => {
    const { options, answer } = normalizeAndShuffleOptions(q.options, q.answer);
    return {
      id: `ai-${idx + 1}`,
      sourceId: q.id,
      source: 'AI Literacy',
      category: q.pillarName,
      difficulty: q.difficulty,
      statements: q.statements ? [...q.statements] : undefined,
      type: 'mcq',
      q: q.question,
      options,
      answer,
      explanation: q.explanation,
    };
  });

  return [
    {
      id: 'aptitude',
      name: 'Aptitude, Reasoning & Verbal',
      time: secTime,
      questions: aptitudeSample,
    },
    {
      id: 'technical',
      name: 'Technical Assessment',
      time: secTime,
      questions: techSample,
    },
    {
      id: 'ai-literacy',
      name: 'AI Literacy',
      time: secTime,
      questions: aiSample,
    },
  ];
}
