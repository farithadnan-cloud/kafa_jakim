import { JAIS_SUBJECTS, SYLLABI, YEARS } from './subjects';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';
import { EXTRA_QUESTIONS_1 } from './extraQuestions1';
import { EXTRA_QUESTIONS_2 } from './extraQuestions2';
import { JAIS_IMLAK_KHAT } from './jaisExtraSubjects';
import { getKssrQuizData, getKssrSubjectsForYear, KSSR_SUBJECTS } from './kssrData';

export { JAIS_SUBJECTS, KSSR_SUBJECTS, SYLLABI, YEARS };

// Pemetaan ID subjek JAIS -> sumber soalan asas + tambahan
const JAIS_SOURCE_MAP = {
  tauhid: { part: QUESTIONS_PART_1.akidah, extra: EXTRA_QUESTIONS_1.akidah, ebook: 'Tauhid' },
  feqah: { part: QUESTIONS_PART_1.ibadah, extra: EXTRA_QUESTIONS_1.ibadah, ebook: 'Feqah' },
  akhlak: { part: QUESTIONS_PART_2.adab, extra: EXTRA_QUESTIONS_2.adab, ebook: 'Akhlak' },
  bahasa_arab: { part: QUESTIONS_PART_2.arab, extra: EXTRA_QUESTIONS_2.arab, ebook: 'Bahasa Arab' },
  hafazan: { part: QUESTIONS_PART_1.hafazan, extra: EXTRA_QUESTIONS_1.hafazan, ebook: 'Hafazan' },
  jawi: { part: QUESTIONS_PART_2.jawi, extra: EXTRA_QUESTIONS_2.jawi, ebook: 'Jawi' },
  sirah: { part: QUESTIONS_PART_1.sirah, extra: EXTRA_QUESTIONS_1.sirah, ebook: 'Sirah' },
  tajwid: { part: QUESTIONS_PART_1.tilawah, extra: EXTRA_QUESTIONS_1.tilawah, ebook: 'Tajwid' },
};

function buildJaisModule(subjectId, year) {
  if (subjectId === 'imlak' || subjectId === 'khat') {
    const data = JAIS_IMLAK_KHAT[subjectId]?.[year];
    if (!data) return null;
    return {
      topic: data.topic,
      ref: data.ref,
      questions: data.questions,
    };
  }

  const mapped = JAIS_SOURCE_MAP[subjectId];
  if (!mapped) return null;

  const base = mapped.part?.[year];
  const extra = mapped.extra?.[year];
  if (!base && !extra) return null;

  const jaisRef = `e-BOOK ${mapped.ebook.toUpperCase()} TAHUN ${year} (KAFA JAIS)`;
  const baseQuestions = (base?.questions || []).map((q) => ({
    ...q,
    ref: q.ref || jaisRef,
  }));
  const extraQuestions = (extra?.questions || []).map((q) => ({
    ...q,
    ref: q.ref || jaisRef,
  }));

  return {
    topic: base?.topic || '',
    ref: jaisRef,
    questions: [...baseQuestions, ...extraQuestions],
  };
}

export function getSubjectsForYear(year, syllabus = 'jais') {
  if (syllabus === 'kssr') {
    return getKssrSubjectsForYear(year);
  }

  return JAIS_SUBJECTS.filter((sub) => year >= sub.minYear).map((subject) => {
    const mod = buildJaisModule(subject.id, year);
    return {
      ...subject,
      year,
      syllabus: 'jais',
      topic: mod?.topic || subject.description,
      ref: mod?.ref || subject.upkkNote,
      questionCount: mod?.questions.length || 0,
    };
  });
}

export function getQuizData(year, subjectId, syllabus = 'jais') {
  if (syllabus === 'kssr') {
    return getKssrQuizData(year, subjectId);
  }

  const subject = JAIS_SUBJECTS.find((s) => s.id === subjectId);
  const mod = buildJaisModule(subjectId, year);
  if (!subject || !mod) return null;

  return {
    subject,
    syllabus: 'jais',
    year,
    topic: mod.topic,
    ref: mod.ref,
    questions: mod.questions,
  };
}

export function getDailyChallenge(year, syllabus = 'jais') {
  const available = getSubjectsForYear(year, syllabus);
  const dayIndex = new Date().getDate() % available.length;
  const sub = available[dayIndex];
  return {
    subject: sub,
    syllabus,
    year,
    topic: sub.topic,
    questionCount: sub.questionCount,
    bonusStars: sub.questionCount * 10,
  };
}

export function calculateLevel(stars) {
  const level = Math.floor(stars / 150) + 1;
  const currentLevelStars = stars % 150;
  const toNextLevel = 150 - currentLevelStars;
  const progressPercent = Math.round((currentLevelStars / 150) * 100);
  return { level, currentLevelStars, toNextLevel, progressPercent };
}
