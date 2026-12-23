import { TECH_QUESTIONS } from './technicalAssessmentQuestions.js';
import { AI_ALL_QUESTIONS } from './aiLiteracyQuestions.js';

export const EXAM_META = {
  totalQuestions: 60,
  totalMinutes: 60,
  sections: [
    { id: 'technical', name: 'Technical Assessment', count: 30, time: 30 * 60 },
    { id: 'ai-literacy', name: 'AI Literacy', count: 30, time: 30 * 60 },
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
 * Builds a fresh 60-question Mock Exam sampled from Technical Assessment (30)
 * and AI Literacy (30), with stratified topic coverage and shuffled options.
 */
export function buildMockExam() {
  const techSample = pickStratified(TECH_QUESTIONS, 'section', 30).map((q, idx) => {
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

  const aiSample = pickStratified(AI_ALL_QUESTIONS, 'pillar', 30).map((q, idx) => {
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
      id: 'technical',
      name: 'Technical Assessment',
      time: 30 * 60,
      questions: techSample,
    },
    {
      id: 'ai-literacy',
      name: 'AI Literacy',
      time: 30 * 60,
      questions: aiSample,
    },
  ];
}
