import { useMemo, useState } from 'react';
import { CheckCircle2, Gamepad2, RotateCcw, Sparkles, Trophy, XCircle, Zap } from 'lucide-react';
import { getSubjectsForYear, SYLLABI, YEARS } from '../data';
import { getStudyChapters, shuffleQuizQuestions } from '../data/chaptersHelper';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// 1. Game Padankan Jawapan (Match Pairs)
function MatchPairsGame({ questions, subject, year, onFinishGame, onBack }) {
  const [seed, setSeed] = useState(0);

  const { pairs, leftItems, rightItems } = useMemo(() => {
    const picked = shuffleQuizQuestions(questions).slice(0, 4);
    const pairList = picked.map((q, idx) => ({
      id: idx,
      prompt: q.q.length > 70 ? `${q.q.slice(0, 68)}...` : q.q,
      answer: q.options[q.answer],
    }));
    return {
      pairs: pairList,
      leftItems: shuffleArray(pairList.map((p) => ({ id: p.id, text: p.prompt }))),
      rightItems: shuffleArray(pairList.map((p) => ({ id: p.id, text: p.answer }))),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, seed]);

  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [wrongPair, setWrongPair] = useState(null);
  const [mistakes, setMistakes] = useState(0);

  const isDone = matchedIds.length === pairs.length && pairs.length > 0;

  const handleRightClick = (rightId) => {
    if (selectedLeft === null || matchedIds.includes(rightId)) return;

    if (selectedLeft === rightId) {
      const nextMatched = [...matchedIds, rightId];
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setWrongPair(null);
      if (nextMatched.length === pairs.length) {
        onFinishGame({
          subjectId: subject.id,
          subjectName: `${subject.shortName} (Padan)`,
          emoji: '🔗',
          year,
          correct: pairs.length,
          total: pairs.length,
          starsEarned: Math.max(10, pairs.length * 15 - mistakes * 5),
        });
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongPair({ left: selectedLeft, right: rightId });
      setTimeout(() => {
        setWrongPair(null);
        setSelectedLeft(null);
      }, 650);
    }
  };

  const handleReplay = () => {
    setSeed((s) => s + 1);
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongPair(null);
    setMistakes(0);
  };

  if (isDone) {
    const earned = Math.max(10, pairs.length * 15 - mistakes * 5);
    return (
      <div className="card" style={{ textAlign: 'center', padding: 24 }}>
        <div style={{ fontSize: 56, marginBottom: 8 }}>🎉</div>
        <h3 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 800 }}>Hebat! Semua Padanan Betul!</h3>
        <p style={{ margin: '0 0 16px', color: 'var(--muted)', fontSize: 13 }}>
          {subject.shortName} • Tahun {year} • Kesilapan: {mistakes}
        </p>
        <div
          style={{
            display: 'inline-block',
            background: '#fef9c3',
            color: '#b45309',
            fontWeight: 800,
            padding: '8px 16px',
            borderRadius: 999,
            marginBottom: 18,
          }}
        >
          +{earned} Bintang XP ⭐
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button type="button" className="btn-primary" onClick={handleReplay}>
            <RotateCcw size={16} /> Main Pusingan Baharu (Rawak)
          </button>
          <button type="button" className="btn-secondary" onClick={onBack}>
            Pilih Game Lain
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="card" style={{ padding: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 800, fontSize: 14 }}>🔗 Padankan Soalan & Jawapan</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#16a34a' }}>
            {matchedIds.length}/{pairs.length} Dipadan
          </span>
        </div>
        <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--muted)' }}>
          Ketik satu soalan di atas/kiri, kemudian ketik jawapan yang sepadan.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {leftItems.map((item) => {
            const matched = matchedIds.includes(item.id);
            const selected = selectedLeft === item.id;
            const isWrong = wrongPair?.left === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={matched}
                onClick={() => setSelectedLeft(item.id)}
                style={{
                  padding: '10px 10px',
                  borderRadius: 14,
                  border: matched
                    ? '2px solid #16a34a'
                    : isWrong
                      ? '2px solid #dc2626'
                      : selected
                        ? '2px solid #2563eb'
                        : '1.5px solid var(--border)',
                  background: matched
                    ? '#dcfce7'
                    : isWrong
                      ? '#fee2e2'
                      : selected
                        ? '#eff6ff'
                        : '#ffffff',
                  fontFamily: 'inherit',
                  fontSize: 12,
                  fontWeight: 700,
                  textAlign: 'left',
                  cursor: matched ? 'default' : 'pointer',
                  minHeight: 76,
                }}
              >
                {item.text}
              </button>
            );
          })}
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {rightItems.map((item) => {
            const matched = matchedIds.includes(item.id);
            const isWrong = wrongPair?.right === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={matched}
                onClick={() => handleRightClick(item.id)}
                style={{
                  padding: '10px 10px',
                  borderRadius: 14,
                  border: matched
                    ? '2px solid #16a34a'
                    : isWrong
                      ? '2px solid #dc2626'
                      : '1.5px solid var(--border)',
                  background: matched ? '#dcfce7' : isWrong ? '#fee2e2' : '#f8fafc',
                  fontFamily: 'inherit',
                  fontSize: 12,
                  fontWeight: 700,
                  textAlign: 'left',
                  cursor: matched ? 'default' : 'pointer',
                  minHeight: 76,
                }}
              >
                {item.text}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// 2. Game Isi Tempat Kosong (Fill in the Blanks)
function FillBlankGame({ questions, subject, year, onFinishGame, onBack }) {
  const [seed, setSeed] = useState(0);

  const items = useMemo(() => {
    return shuffleQuizQuestions(questions)
      .slice(0, 5)
      .map((q) => ({
        prompt: q.q,
        correctAnswer: q.options[q.answer],
        wordBank: shuffleArray(q.options),
        explanation: q.explanation,
      }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, seed]);

  const [idx, setIdx] = useState(0);
  const [chosenWord, setChosenWord] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = items[idx];
  const isCorrect = chosenWord === current?.correctAnswer;

  const handleCheck = () => {
    if (!chosenWord || checked) return;
    setChecked(true);
    if (chosenWord === current.correctAnswer) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (idx + 1 < items.length) {
      setIdx((i) => i + 1);
      setChosenWord(null);
      setChecked(false);
    } else {
      onFinishGame({
        subjectId: subject.id,
        subjectName: `${subject.shortName} (Isi Kosong)`,
        emoji: '✍️',
        year,
        correct: score,
        total: items.length,
        starsEarned: score * 12,
      });
      setDone(true);
    }
  };

  const handleReplay = () => {
    setSeed((s) => s + 1);
    setIdx(0);
    setChosenWord(null);
    setChecked(false);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 24 }}>
        <div style={{ fontSize: 56, marginBottom: 8 }}>✍️</div>
        <h3 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 800 }}>Tamat Isi Tempat Kosong!</h3>
        <p style={{ margin: '0 0 16px', color: 'var(--muted)', fontSize: 13 }}>
          Skor anda: {score}/{items.length} • +{score * 12} Bintang XP
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button type="button" className="btn-primary" onClick={handleReplay}>
            <RotateCcw size={16} /> Main Semula (Rawak)
          </button>
          <button type="button" className="btn-secondary" onClick={onBack}>
            Pilih Game Lain
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 800, color: '#2563eb' }}>
            ✍️ ISI TEMPAT KOSONG
          </span>
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted)' }}>
            {idx + 1} / {items.length}
          </span>
        </div>
        <p style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 800, lineHeight: 1.5 }}>
          {current.prompt}
        </p>
        <div
          style={{
            padding: '12px 14px',
            borderRadius: 14,
            border: '2px dashed #93c5fd',
            background: '#eff6ff',
            fontSize: 14,
            fontWeight: 800,
            color: chosenWord ? '#1e3a8a' : '#64748b',
            textAlign: 'center',
          }}
        >
          {chosenWord || 'Ketik perkataan/jawapan di bawah untuk isi tempat kosong'}
        </div>
      </div>

      {/* Word Bank */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {current.wordBank.map((word, i) => {
          const isPicked = chosenWord === word;
          return (
            <button
              key={i}
              type="button"
              disabled={checked}
              onClick={() => setChosenWord(word)}
              style={{
                flex: '1 1 46%',
                padding: '12px 10px',
                borderRadius: 14,
                border: isPicked ? '2px solid #2563eb' : '1.5px solid var(--border)',
                background: isPicked ? '#dbeafe' : '#ffffff',
                fontFamily: 'inherit',
                fontSize: 13,
                fontWeight: 700,
                cursor: checked ? 'default' : 'pointer',
              }}
            >
              {word}
            </button>
          );
        })}
      </div>

      {!checked ? (
        <button type="button" className="btn-primary" disabled={!chosenWord} onClick={handleCheck}>
          SEMAK JAWAPAN
        </button>
      ) : (
        <div className={`feedback-banner ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
          <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 6 }}>
            {isCorrect ? '✅ Tepat sekali! +12 XP' : `❌ Jawapan betul: ${current.correctAnswer}`}
          </div>
          <p style={{ margin: '0 0 12px', fontSize: 13 }}>{current.explanation}</p>
          <button type="button" className="btn-primary" onClick={handleNext}>
            {idx + 1 < items.length ? 'SOALAN SETERUSNYA' : 'LIHAT SKOR'}
          </button>
        </div>
      )}
    </div>
  );
}

// 3. Game Kilat Betul atau Salah (True / False)
function TrueFalseGame({ questions, subject, year, onFinishGame, onBack }) {
  const [seed, setSeed] = useState(0);

  const cards = useMemo(() => {
    return shuffleQuizQuestions(questions)
      .slice(0, 6)
      .map((q) => {
        const makeTrue = Math.random() >= 0.45;
        const wrongIdx = q.options.findIndex((_, i) => i !== q.answer);
        const shownAnswer = makeTrue ? q.options[q.answer] : q.options[wrongIdx >= 0 ? wrongIdx : 0];
        return {
          question: q.q,
          shownAnswer,
          isStatementTrue: makeTrue,
          correctAnswer: q.options[q.answer],
        };
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, seed]);

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [done, setDone] = useState(false);

  const current = cards[idx];

  const handleAnswer = (userSaysTrue) => {
    if (feedback) return;
    const isCorrect = userSaysTrue === current.isStatementTrue;
    if (isCorrect) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
    setFeedback({ isCorrect });
  };

  const handleNext = () => {
    setFeedback(null);
    if (idx + 1 < cards.length) {
      setIdx((i) => i + 1);
    } else {
      onFinishGame({
        subjectId: subject.id,
        subjectName: `${subject.shortName} (Kilat)`,
        emoji: '⚡',
        year,
        correct: score,
        total: cards.length,
        starsEarned: score * 10,
      });
      setDone(true);
    }
  };

  const handleReplay = () => {
    setSeed((s) => s + 1);
    setIdx(0);
    setScore(0);
    setStreak(0);
    setFeedback(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 24 }}>
        <div style={{ fontSize: 56, marginBottom: 8 }}>⚡</div>
        <h3 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 800 }}>Cabaran Kilat Tamat!</h3>
        <p style={{ margin: '0 0 16px', color: 'var(--muted)', fontSize: 13 }}>
          Betul: {score}/{cards.length} • +{score * 10} Bintang XP
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button type="button" className="btn-primary" onClick={handleReplay}>
            <RotateCcw size={16} /> Main Semula (Rawak)
          </button>
          <button type="button" className="btn-secondary" onClick={onBack}>
            Pilih Game Lain
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <span style={{ fontSize: 12, fontWeight: 800, color: '#d97706' }}>
            ⚡ KILAT BETUL / SALAH • {idx + 1}/{cards.length}
          </span>
          <span style={{ fontSize: 12, fontWeight: 800, color: '#16a34a' }}>
            🔥 Kombo: {streak}
          </span>
        </div>
        <div style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 8 }}>{current.question}</div>
        <div
          style={{
            padding: 14,
            borderRadius: 14,
            background: '#f8fafc',
            border: '1.5px solid var(--border)',
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          Cadangan Jawapan: "{current.shownAnswer}"
        </div>
      </div>

      {!feedback ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <button
            type="button"
            className="btn-primary"
            style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)' }}
            onClick={() => handleAnswer(true)}
          >
            <CheckCircle2 size={18} /> BETUL
          </button>
          <button
            type="button"
            className="btn-primary"
            style={{ background: 'linear-gradient(135deg, #dc2626, #b91c1c)', boxShadow: '0 6px 16px rgba(220,38,38,0.25)' }}
            onClick={() => handleAnswer(false)}
          >
            <XCircle size={18} /> SALAH
          </button>
        </div>
      ) : (
        <div className={`feedback-banner ${feedback.isCorrect ? 'is-correct' : 'is-wrong'}`}>
          <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 6 }}>
            {feedback.isCorrect ? '⚡ Betul! +10 XP' : '❌ Kurang tepat!'}
          </div>
          <div style={{ fontSize: 13, marginBottom: 12 }}>
            Jawapan sebenar: <strong>{current.correctAnswer}</strong>
          </div>
          <button type="button" className="btn-primary" onClick={handleNext}>
            {idx + 1 < cards.length ? 'SETERUSNYA' : 'TAMAT'}
          </button>
        </div>
      )}
    </div>
  );
}

export default function GamesTab({
  selectedSyllabus,
  onSelectSyllabus,
  selectedYear,
  onSelectYear,
  onFinishGame,
}) {
  const subjects = getSubjectsForYear(selectedYear, selectedSyllabus);
  const [subjectId, setSubjectId] = useState(subjects[0]?.id || 'tauhid');
  const [activeMode, setActiveMode] = useState(null);

  const validSubject = subjects.find((s) => s.id === subjectId) || subjects[0];
  const study = validSubject
    ? getStudyChapters(selectedYear, validSubject.id, selectedSyllabus)
    : null;
  const allQuestions = study ? study.chapters.flatMap((c) => c.questions) : [];

  if (activeMode && validSubject && allQuestions.length > 0) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
            type="button"
            className="btn-secondary"
            style={{ padding: '8px 12px', fontSize: 13 }}
            onClick={() => setActiveMode(null)}
          >
            ← Tukar Game
          </button>
          <span className="jakim-badge">
            {validSubject.emoji} {validSubject.shortName} • Thn {selectedYear}
          </span>
        </div>

        {activeMode === 'match' && (
          <MatchPairsGame
            questions={allQuestions}
            subject={validSubject}
            year={selectedYear}
            onFinishGame={onFinishGame}
            onBack={() => setActiveMode(null)}
          />
        )}
        {activeMode === 'fill' && (
          <FillBlankGame
            questions={allQuestions}
            subject={validSubject}
            year={selectedYear}
            onFinishGame={onFinishGame}
            onBack={() => setActiveMode(null)}
          />
        )}
        {activeMode === 'tf' && (
          <TrueFalseGame
            questions={allQuestions}
            subject={validSubject}
            year={selectedYear}
            onFinishGame={onFinishGame}
            onBack={() => setActiveMode(null)}
          />
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
          color: '#ffffff',
          border: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Gamepad2 size={18} />
          <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 0.4 }}>
            ARCADE PEMBELAJARAN INTERAKTIF
          </span>
        </div>
        <h2 style={{ margin: '0 0 4px', fontSize: 20, fontWeight: 800 }}>
          Belajar Sambil Bermain!
        </h2>
        <p style={{ margin: 0, fontSize: 13, opacity: 0.92 }}>
          Pilih silibus, tahun dan subjek — soalan diacak secara rawak setiap kali main.
        </p>
      </div>

      {/* Syllabus */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {SYLLABI.map((item) => {
          const active = selectedSyllabus === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSyllabus(item.id)}
              style={{
                padding: '10px 12px',
                borderRadius: 14,
                border: active ? '2px solid #7c3aed' : '1.5px solid var(--border)',
                background: active ? '#f5f3ff' : '#ffffff',
                color: active ? '#5b21b6' : 'var(--text)',
                fontFamily: 'inherit',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div style={{ fontWeight: 800, fontSize: 13 }}>
                {item.emoji} {item.name}
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{item.badge}</div>
            </button>
          );
        })}
      </div>

      {/* Year */}
      <div className="year-tabs">
        {YEARS.map((item) => (
          <button
            key={item.year}
            type="button"
            className={`year-tab ${selectedYear === item.year ? 'active' : ''}`}
            onClick={() => onSelectYear(item.year)}
          >
            {item.short}
          </button>
        ))}
      </div>

      {/* Subject Picker */}
      <div className="card" style={{ padding: 14 }}>
        <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>Pilih Subjek:</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {subjects.map((sub) => {
            const active = validSubject?.id === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => setSubjectId(sub.id)}
                style={{
                  padding: '6px 10px',
                  borderRadius: 999,
                  border: active ? '1.5px solid #7c3aed' : '1px solid var(--border)',
                  background: active ? '#ede9fe' : '#f8fafc',
                  color: active ? '#5b21b6' : 'var(--text)',
                  fontFamily: 'inherit',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {sub.emoji} {sub.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 Game Modes */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button
          type="button"
          className="card"
          onClick={() => setActiveMode('match')}
          style={{
            width: '100%',
            textAlign: 'left',
            cursor: 'pointer',
            fontFamily: 'inherit',
            background: '#eff6ff',
            borderColor: '#bfdbfe',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 30 }}>🔗</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: 16 }}>Padankan Jawapan Betul</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                Sambungkan soalan dengan jawapan yang tepat (+60 XP)
              </div>
            </div>
          </div>
          <Sparkles size={18} color="#2563eb" />
        </button>

        <button
          type="button"
          className="card"
          onClick={() => setActiveMode('fill')}
          style={{
            width: '100%',
            textAlign: 'left',
            cursor: 'pointer',
            fontFamily: 'inherit',
            background: '#f0fdf4',
            borderColor: '#bbf7d0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 30 }}>✍️</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: 16 }}>Isi Tempat Kosong</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                Pilih perkataan tepat untuk melengkapkan jawapan (+60 XP)
              </div>
            </div>
          </div>
          <Trophy size={18} color="#16a34a" />
        </button>

        <button
          type="button"
          className="card"
          onClick={() => setActiveMode('tf')}
          style={{
            width: '100%',
            textAlign: 'left',
            cursor: 'pointer',
            fontFamily: 'inherit',
            background: '#fffbeb',
            borderColor: '#fde68a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 30 }}>⚡</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: 16 }}>Kilat Betul atau Salah</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                Uji kepantasan & bina kombo jawapan betul (+60 XP)
              </div>
            </div>
          </div>
          <Zap size={18} color="#d97706" />
        </button>
      </div>
    </div>
  );
}
