import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, RotateCcw, Shuffle, Volume2, X, XCircle } from 'lucide-react';
import { getQuizForChapter, shuffleQuizQuestions } from '../data/chaptersHelper';
import { getSpeechLangForSubject, playTone, speakText, stopSpeaking } from '../utils/soundHelper';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function ActiveQuiz({
  year,
  subjectId,
  syllabus = 'jais',
  chapterIndex = null,
  onExit,
  onFinish,
}) {
  const baseQuiz = getQuizForChapter(year, subjectId, syllabus, chapterIndex);
  const [attemptSeed, setAttemptSeed] = useState(0);

  const questions = useMemo(() => {
    if (!baseQuiz?.questions?.length) return [];
    return shuffleQuizQuestions(baseQuiz.questions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year, subjectId, syllabus, chapterIndex, attemptSeed]);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [completed, setCompleted] = useState(false);

  if (!baseQuiz || questions.length === 0) {
    return (
      <div className="app-shell" style={{ padding: 20 }}>
        <div className="card">
          <p>Maaf, soalan untuk subjek ini tidak ditemui.</p>
          <button type="button" className="btn-primary" onClick={onExit}>
            Kembali
          </button>
        </div>
      </div>
    );
  }

  const total = questions.length;
  const maxXp = total * 10;
  const currentXp = correctCount * 10;
  const currentQuestion = questions[index];
  const isCorrect = selected === currentQuestion.answer;
  const questionRef = currentQuestion.ref || baseQuiz.ref;

  const handleCheck = () => {
    if (selected === null || checked) return;
    setChecked(true);
    const right = selected === currentQuestion.answer;
    playTone(right ? 'correct' : 'wrong');
    if (right) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < total) {
      setIndex((prev) => prev + 1);
      setSelected(null);
      setChecked(false);
    } else {
      const earnedStars = correctCount * 10;
      onFinish({
        subjectId: baseQuiz.subject.id,
        subjectName: baseQuiz.subject.shortName,
        syllabus,
        emoji: baseQuiz.subject.emoji,
        year,
        correct: correctCount,
        total,
        starsEarned: earnedStars,
      });
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setAttemptSeed((s) => s + 1);
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setCorrectCount(0);
    setCompleted(false);
  };

  if (completed) {
    const accuracy = Math.round((correctCount / total) * 100);
    return (
      <div className="app-shell" style={{ justifyContent: 'center', padding: 20 }}>
        <div className="card" style={{ textAlign: 'center', padding: '28px 20px' }}>
          <div style={{ fontSize: 64, marginBottom: 8 }}>{accuracy >= 80 ? '🏆' : accuracy >= 50 ? '🌟' : '💪'}</div>
          <h2 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 800 }}>
            {accuracy >= 80 ? 'Mumtaz! Syabas!' : accuracy >= 50 ? 'Bagus! Teruskan Usaha!' : 'Cuba Lagi!'}
          </h2>
          <p style={{ margin: '0 0 6px', color: 'var(--muted)', fontSize: 14 }}>
            {baseQuiz.subject.name} • Tahun {year} ({baseQuiz.chapterTitle})
          </p>
          <p style={{ margin: '0 0 20px', color: '#2563eb', fontSize: 12, fontWeight: 700 }}>
            📚 {baseQuiz.ref}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 10,
              marginBottom: 22,
            }}
          >
            <div style={{ background: '#f0fdf4', padding: 12, borderRadius: 16 }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#16a34a' }}>
                {correctCount}/{total}
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#15803d' }}>Betul</div>
            </div>
            <div style={{ background: '#fef9c3', padding: 12, borderRadius: 16 }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#d97706' }}>+{currentXp}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#b45309' }}>Bintang XP</div>
            </div>
            <div style={{ background: '#eff6ff', padding: 12, borderRadius: 16 }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#2563eb' }}>{accuracy}%</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#1d4ed8' }}>Ketepatan</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button type="button" className="btn-primary" onClick={onExit}>
              Kembali ke Senarai Kuiz <ArrowRight size={18} />
            </button>
            <button type="button" className="btn-secondary" onClick={handleRestart}>
              <RotateCcw size={16} /> Main Semula (Soalan Rawak)
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progressWidth = ((index + (checked ? 1 : 0)) / total) * 100;

  return (
    <div className="app-shell" style={{ padding: '16px 16px 28px' }}>
      {/* Top Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
        <button
          type="button"
          className="btn-secondary"
          style={{ padding: '8px 12px', fontSize: 13 }}
          onClick={() => {
            stopSpeaking();
            onExit();
          }}
        >
          <X size={16} /> Keluar
        </button>

        <div style={{ flex: 1 }}>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressWidth}%` }} />
          </div>
        </div>

        <div
          style={{
            fontSize: 13,
            fontWeight: 800,
            color: '#16a34a',
            background: '#dcfce7',
            padding: '6px 10px',
            borderRadius: 999,
            whiteSpace: 'nowrap',
          }}
        >
          {currentXp} 🏃 / {maxXp}
        </div>
      </div>

      {/* Subject & Randomizer Pill */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, gap: 8, flexWrap: 'wrap' }}>
        <span className="jakim-badge">
          {baseQuiz.subject.emoji} {baseQuiz.subject.shortName} • Thn {year}
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 11,
            fontWeight: 700,
            color: '#64748b',
          }}
        >
          <Shuffle size={12} /> Rawak • SOALAN {index + 1} / {total}
        </span>
      </div>

      {/* Question Card */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted)', marginBottom: 6 }}>
          {baseQuiz.topic}
        </div>
        <h2 style={{ margin: '0 0 10px', fontSize: 18, lineHeight: 1.5, fontWeight: 800 }}>
          {currentQuestion.q}
        </h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11,
              fontWeight: 700,
              color: '#1d4ed8',
              background: '#eff6ff',
              padding: '4px 10px',
              borderRadius: 999,
            }}
          >
            <BookOpen size={12} /> Rujukan: {questionRef}
          </div>
          <button
            type="button"
            onClick={() => speakText(currentQuestion.q, getSpeechLangForSubject(baseQuiz.subject.id))}
            style={{
              border: 'none',
              background: '#f1f5f9',
              color: '#334155',
              borderRadius: 999,
              padding: '4px 10px',
              fontSize: 11,
              fontWeight: 700,
              fontFamily: 'inherit',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Volume2 size={12} /> Baca Soalan
          </button>
        </div>
      </div>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {currentQuestion.options.map((opt, optIdx) => {
          let cls = 'option-btn';
          if (checked) {
            if (optIdx === currentQuestion.answer) cls += ' correct';
            else if (optIdx === selected) cls += ' wrong';
          } else if (selected === optIdx) {
            cls += ' selected';
          }

          return (
            <button
              key={optIdx}
              type="button"
              className={cls}
              disabled={checked}
              onClick={() => setSelected(optIdx)}
            >
              <span className="option-letter">{LETTERS[optIdx]}</span>
              <span style={{ flex: 1, lineHeight: 1.45 }}>{opt}</span>
            </button>
          );
        })}
      </div>

      {/* Action / Feedback */}
      {!checked ? (
        <div style={{ marginTop: 20 }}>
          <button
            type="button"
            className="btn-primary"
            disabled={selected === null}
            onClick={handleCheck}
          >
            SEMAK JAWAPAN
          </button>
        </div>
      ) : (
        <div className={`feedback-banner ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 16 }}>
              {isCorrect ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
              {isCorrect ? 'Betul!' : 'Belum tepat'}
            </div>
            {isCorrect && (
              <span style={{ fontWeight: 800, fontSize: 14 }}>+10 XP</span>
            )}
          </div>
          {!isCorrect && (
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
              Jawapan betul: {LETTERS[currentQuestion.answer]}. {currentQuestion.options[currentQuestion.answer]}
            </div>
          )}
          <p style={{ margin: '0 0 8px', fontSize: 13, lineHeight: 1.5 }}>
            {currentQuestion.explanation}
          </p>
          <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.85, marginBottom: 12 }}>
            📚 Rujukan: {questionRef}
          </div>
          <button type="button" className="btn-primary" onClick={handleNext}>
            {index + 1 < total ? 'SETERUSNYA' : 'LIHAT KEPUTUSAN'} <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
