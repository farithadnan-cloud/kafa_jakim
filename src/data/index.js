import { SUBJECTS, YEARS } from './subjects';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';

const ALL_QUESTIONS = {
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
};

export { SUBJECTS, YEARS };

export function getSubjectsForYear(year) {
  return SUBJECTS.map((subject) => {
    const yearData = ALL_QUESTIONS[subject.id]?.[year] || {
      topic: subject.description,
      questions: [],
    };
    return {
      ...subject,
      year,
      topic: yearData.topic,
      questionCount: yearData.questions.length,
    };
  });
}

export function getQuizData(year, subjectId) {
  const subject = SUBJECTS.find((s) => s.id === subjectId);
  const yearData = ALL_QUESTIONS[subjectId]?.[year];
  if (!subject || !yearData) return null;
  return {
    subject,
    year,
    topic: yearData.topic,
    questions: yearData.questions,
  };
}

export function getDailyChallenge(year) {
  const dayIndex = new Date().getDate() % SUBJECTS.length;
  const subject = SUBJECTS[dayIndex];
  const yearData = ALL_QUESTIONS[subject.id]?.[year];
  return {
    subject,
    year,
    topic: yearData?.topic || subject.description,
    questionCount: yearData?.questions.length || 5,
    bonusStars: (yearData?.questions.length || 5) * 10,
  };
}

export function calculateLevel(stars) {
  const level = Math.floor(stars / 150) + 1;
  const currentLevelStars = stars % 150;
  const toNextLevel = 150 - currentLevelStars;
  const progressPercent = Math.round((currentLevelStars / 150) * 100);
  return { level, currentLevelStars, toNextLevel, progressPercent };
}
