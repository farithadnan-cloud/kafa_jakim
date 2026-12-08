import { getQuizData, getSubjectsForYear } from './index';

function chunkArray(arr, numChunks) {
  const result = [];
  const size = Math.ceil(arr.length / numChunks);
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

function buildBabTitle(topic, babIndex, questions) {
  const parts = topic
    .split(/[,&]/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts[babIndex]) {
    return parts[babIndex];
  }
  const firstQ = questions[0]?.q || topic;
  const cleaned = firstQ.replace(/[?:"]/g, '').trim();
  return cleaned.length > 42 ? `${cleaned.slice(0, 42)}...` : cleaned;
}

export function getStudyChapters(year, subjectId, syllabus = 'jais') {
  const quiz = getQuizData(year, subjectId, syllabus);
  if (!quiz || !quiz.questions.length) return null;

  const chunks = chunkArray(quiz.questions, 3);
  const chapters = chunks.map((qs, idx) => {
    const babTitle = buildBabTitle(quiz.topic, idx, qs);
    const notes = qs.map((item) => ({
      point: item.explanation || item.options[item.answer],
      highlight: item.options[item.answer],
      ref: item.ref || quiz.ref,
    }));

    const flashcards = qs.map((item, qIdx) => ({
      id: `${subjectId}-${year}-bab${idx + 1}-${qIdx}`,
      front: item.q,
      back: item.options[item.answer],
      detail: item.explanation,
    }));

    return {
      index: idx,
      babLabel: `Bab ${idx + 1}`,
      title: babTitle,
      ref: qs[0]?.ref || quiz.ref,
      notes,
      flashcards,
      questions: qs,
    };
  });

  return {
    subject: quiz.subject,
    year,
    syllabus,
    topic: quiz.topic,
    ref: quiz.ref,
    chapters,
  };
}

export function getQuizForChapter(year, subjectId, syllabus = 'jais', chapterIndex = null) {
  const study = getStudyChapters(year, subjectId, syllabus);
  if (!study) return null;

  if (chapterIndex === null || chapterIndex === undefined || chapterIndex === 'all') {
    const full = getQuizData(year, subjectId, syllabus);
    return { ...full, chapterTitle: 'Semua Bab' };
  }

  const chapter = study.chapters[chapterIndex];
  if (!chapter) return null;

  return {
    subject: study.subject,
    syllabus,
    year,
    topic: `${chapter.babLabel}: ${chapter.title}`,
    chapterTitle: `${chapter.babLabel}: ${chapter.title}`,
    ref: chapter.ref,
    questions: chapter.questions,
  };
}

export function getAllSubjectsList(year, syllabus = 'jais') {
  return getSubjectsForYear(year, syllabus);
}

export function shuffleQuizQuestions(questions) {
  const arr = questions.map((q) => {
    const indexedOptions = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.answer,
    }));
    for (let i = indexedOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexedOptions[i], indexedOptions[j]] = [indexedOptions[j], indexedOptions[i]];
    }
    return {
      ...q,
      options: indexedOptions.map((o) => o.text),
      answer: indexedOptions.findIndex((o) => o.isCorrect),
    };
  });

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
