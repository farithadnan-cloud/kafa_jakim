import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  Layers,
  Play,
  RotateCw,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { getStudyChapters } from '../data/chaptersHelper';
import { getSubjectsForYear, SYLLABI, YEARS } from '../data';
import { BM_RICH_NOTES } from '../data/bmRichNotes';
import { getSpeechLangForSubject, playTone, speakText, stopSpeaking } from '../utils/soundHelper';

export default function NotesTab({
  selectedSyllabus,
  onSelectSyllabus,
  selectedYear,
  onSelectYear,
  masteredCards,
  onToggleMastered,
  onStartChapterQuiz,
}) {
  const [selectedSubjectId, setSelectedSubjectId] = useState(null);
  const [activeBabIdx, setActiveBabIdx] = useState(0);
  const [flippedCardId, setFlippedCardId] = useState(null);
  const [speakingKey, setSpeakingKey] = useState(null);
  const [revealedIdioms, setRevealedIdioms] = useState({});
  const [storyAnswer, setStoryAnswer] = useState(null);

  const subjects = getSubjectsForYear(selectedYear, selectedSyllabus);
  const activeSubjectId =
    selectedSubjectId && subjects.some((s) => s.id === selectedSubjectId)
      ? selectedSubjectId
      : null;

  const studyData = activeSubjectId
    ? getStudyChapters(selectedYear, activeSubjectId, selectedSyllabus)
    : null;

  const handleToggleSpeak = (key, text, subjectId) => {
    if (speakingKey === key) {
      stopSpeaking();
      setSpeakingKey(null);
      return;
    }
    setSpeakingKey(key);
    const lang = getSpeechLangForSubject(subjectId);
    speakText(text, lang, () => setSpeakingKey(null));
  };

  // Paparan Nota & Flashcard Interaktif mengikut Bab
  if (studyData) {
    const activeChapter = studyData.chapters[activeBabIdx] || studyData.chapters[0];
    const masteredInBab = activeChapter.flashcards.filter((c) => masteredCards.includes(c.id)).length;
    const bmRich = studyData.subject.id === 'bm' ? BM_RICH_NOTES[selectedYear] : null;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Back & Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <button
            type="button"
            className="btn-secondary"
            style={{ padding: '8px 12px', fontSize: 13 }}
            onClick={() => {
              stopSpeaking();
              setSpeakingKey(null);
              setSelectedSubjectId(null);
              setActiveBabIdx(0);
              setFlippedCardId(null);
              setStoryAnswer(null);
            }}
          >
            <ChevronLeft size={16} /> Semua Subjek
          </button>
          <span className="jakim-badge">
            {studyData.subject.emoji} {studyData.subject.shortName} • Thn {selectedYear}
          </span>
        </div>

        {/* Chapter Tabs (Bab 1, Bab 2, Bab 3) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {studyData.chapters.map((ch) => {
            const isActive = ch.index === activeChapter.index;
            return (
              <button
                key={ch.index}
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setSpeakingKey(null);
                  setActiveBabIdx(ch.index);
                  setFlippedCardId(null);
                }}
                style={{
                  padding: '10px 8px',
                  borderRadius: 14,
                  border: isActive ? '2px solid #2563eb' : '1.5px solid var(--border)',
                  background: isActive ? '#eff6ff' : '#ffffff',
                  color: isActive ? '#1d4ed8' : 'var(--text)',
                  fontFamily: 'inherit',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 13 }}>{ch.babLabel}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>
                  {ch.questions.length} Soalan
                </div>
              </button>
            );
          })}
        </div>

        {/* Chapter Overview Card */}
        <div
          className="card"
          style={{
            background: studyData.subject.tint,
            borderColor: studyData.subject.border,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 800, color: studyData.subject.accent, marginBottom: 4 }}>
            {activeChapter.babLabel.toUpperCase()}
          </div>
          <h2 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 800 }}>
            {activeChapter.title}
          </h2>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#475569', marginBottom: 14 }}>
            📚 Rujukan: {activeChapter.ref}
          </div>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              stopSpeaking();
              onStartChapterQuiz(selectedYear, studyData.subject.id, selectedSyllabus, activeChapter.index);
            }}
          >
            <Play size={16} fill="#fff" /> Kuiz {activeChapter.babLabel} (Soalan Rawak • {activeChapter.questions.length} Soalan)
          </button>
        </div>

        {/* Nota Ringkas Interaktif dengan Butang Suara */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <BookOpen size={18} color="#2563eb" />
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>
                Nota Penting {activeChapter.babLabel}
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                handleToggleSpeak(
                  `all-${activeChapter.index}`,
                  activeChapter.notes.map((n) => `${n.highlight}. ${n.point}`).join(' '),
                  studyData.subject.id
                )
              }
              style={{
                border: '1px solid #bfdbfe',
                background: speakingKey === `all-${activeChapter.index}` ? '#2563eb' : '#eff6ff',
                color: speakingKey === `all-${activeChapter.index}` ? '#ffffff' : '#1d4ed8',
                borderRadius: 999,
                padding: '5px 10px',
                fontSize: 11,
                fontWeight: 700,
                fontFamily: 'inherit',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              {speakingKey === `all-${activeChapter.index}` ? (
                <>
                  <Square size={11} fill="#fff" /> Berhenti
                </>
              ) : (
                <>
                  <Volume2 size={13} /> Baca Semua
                </>
              )}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {activeChapter.notes.map((n, i) => {
              const noteKey = `note-${activeChapter.index}-${i}`;
              const isSpeaking = speakingKey === noteKey;
              return (
                <div
                  key={i}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 14,
                    background: '#f8fafc',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <div style={{ fontSize: 13, fontWeight: 800, color: '#16a34a', marginBottom: 4 }}>
                      💡 {n.highlight}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleSpeak(noteKey, `${n.highlight}. ${n.point}`, studyData.subject.id)}
                      aria-label="Dengar nota"
                      style={{
                        border: 'none',
                        background: isSpeaking ? '#16a34a' : '#e2e8f0',
                        color: isSpeaking ? '#ffffff' : '#334155',
                        borderRadius: 999,
                        padding: '4px 9px',
                        fontSize: 11,
                        fontWeight: 700,
                        fontFamily: 'inherit',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        flexShrink: 0,
                      }}
                    >
                      {isSpeaking ? <Square size={10} fill="#fff" /> : <Volume2 size={12} />}
                      {isSpeaking ? 'Stop' : 'Dengar'}
                    </button>
                  </div>
                  <div style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--text)' }}>
                    {n.point}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bahagian Khas Bahasa Melayu: Peribahasa, Simpulan Bahasa & Cerita Pendek Interaktif */}
        {bmRich && (
          <>
            <div className="card" style={{ borderColor: '#bfdbfe', background: '#f8fbff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <span style={{ fontSize: 20 }}>💬</span>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>
                  Peribahasa & Simpulan Bahasa (Tahun {selectedYear})
                </h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {bmRich.idioms.map((item, idx) => {
                  const key = `idiom-${idx}`;
                  const isSpeaking = speakingKey === key;
                  const isRevealed = revealedIdioms[idx];
                  return (
                    <div
                      key={idx}
                      style={{
                        background: '#ffffff',
                        border: '1px solid #dbeafe',
                        borderRadius: 14,
                        padding: 12,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontWeight: 800, fontSize: 14, color: '#1d4ed8' }}>
                          {item.term}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleToggleSpeak(
                              key,
                              `${item.term}. Maksudnya, ${item.meaning}. Contoh ayat: ${item.example}`,
                              'bm'
                            )
                          }
                          style={{
                            border: 'none',
                            background: isSpeaking ? '#2563eb' : '#eff6ff',
                            color: isSpeaking ? '#ffffff' : '#1d4ed8',
                            borderRadius: 999,
                            padding: '4px 9px',
                            fontSize: 11,
                            fontWeight: 700,
                            fontFamily: 'inherit',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                          }}
                        >
                          {isSpeaking ? <Square size={10} fill="#fff" /> : <Volume2 size={12} />}
                          {isSpeaking ? 'Stop' : 'Dengar Ayat'}
                        </button>
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}>
                        <strong>Maksud:</strong> {item.meaning}
                      </div>
                      <div style={{ fontSize: 13, background: '#f8fafc', padding: 8, borderRadius: 10, marginBottom: 8 }}>
                        <strong>Contoh Ayat:</strong> {item.example}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          playTone('flip');
                          setRevealedIdioms((prev) => ({ ...prev, [idx]: !prev[idx] }));
                        }}
                        style={{
                          border: '1px dashed #93c5fd',
                          background: isRevealed ? '#dcfce7' : '#ffffff',
                          color: isRevealed ? '#14532d' : '#1e3a8a',
                          borderRadius: 10,
                          padding: '7px 10px',
                          width: '100%',
                          textAlign: 'left',
                          fontSize: 12,
                          fontWeight: 700,
                          fontFamily: 'inherit',
                          cursor: 'pointer',
                        }}
                      >
                        ✍️ {isRevealed ? item.example : `${item.blankSentence} (Ketik untuk semak)`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cerita Pendek Interaktif */}
            <div className="card" style={{ borderColor: '#fde68a', background: '#fffdf5' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 800, color: '#b45309' }}>
                    📖 CERITA PENDEK INTERAKTIF
                  </div>
                  <h3 style={{ margin: '2px 0 0', fontSize: 16, fontWeight: 800 }}>
                    {bmRich.story.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleToggleSpeak(
                      'story',
                      `${bmRich.story.title}. ${bmRich.story.text}`,
                      'bm'
                    )
                  }
                  style={{
                    border: 'none',
                    background: speakingKey === 'story' ? '#d97706' : '#fef3c7',
                    color: speakingKey === 'story' ? '#ffffff' : '#92400e',
                    borderRadius: 999,
                    padding: '6px 11px',
                    fontSize: 12,
                    fontWeight: 700,
                    fontFamily: 'inherit',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    flexShrink: 0,
                  }}
                >
                  {speakingKey === 'story' ? <Square size={11} fill="#fff" /> : <Volume2 size={14} />}
                  {speakingKey === 'story' ? 'Berhenti' : 'Baca Cerita'}
                </button>
              </div>
              <div style={{ fontSize: 11, color: '#92400e', marginBottom: 8 }}>
                📚 {bmRich.story.ref}
              </div>
              <p style={{ margin: '0 0 12px', fontSize: 14, lineHeight: 1.65, color: '#1e293b' }}>
                {bmRich.story.text}
              </p>

              <div style={{ background: '#ffffff', border: '1px solid #fde68a', borderRadius: 14, padding: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>
                  ❓ {bmRich.story.question}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {bmRich.story.options.map((opt, oIdx) => {
                    const picked = storyAnswer === oIdx;
                    const isRight = oIdx === bmRich.story.answer;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => {
                          setStoryAnswer(oIdx);
                          playTone(isRight ? 'correct' : 'wrong');
                        }}
                        style={{
                          padding: '8px 10px',
                          borderRadius: 10,
                          border: picked
                            ? isRight
                              ? '1.5px solid #16a34a'
                              : '1.5px solid #dc2626'
                            : '1px solid var(--border)',
                          background: picked ? (isRight ? '#dcfce7' : '#fee2e2') : '#f8fafc',
                          fontFamily: 'inherit',
                          fontSize: 12,
                          fontWeight: 700,
                          textAlign: 'left',
                          cursor: 'pointer',
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Kad Imbas Interaktif (Flip Flashcards) */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={18} color="#d97706" />
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>
                Kad Imbas Interaktif
              </h3>
            </div>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#16a34a' }}>
              {masteredInBab}/{activeChapter.flashcards.length} Faham
            </span>
          </div>
          <p style={{ margin: '0 0 12px', fontSize: 12, color: 'var(--muted)' }}>
            Ketik kad untuk pusing & semak jawapan, kemudian tanda ✅ jika sudah faham.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {activeChapter.flashcards.map((card) => {
              const isFlipped = flippedCardId === card.id;
              const isMastered = masteredCards.includes(card.id);
              return (
                <div
                  key={card.id}
                  style={{
                    borderRadius: 16,
                    border: isMastered ? '1.5px solid #86efac' : '1.5px solid var(--border)',
                    background: isFlipped ? '#eff6ff' : isMastered ? '#f0fdf4' : '#ffffff',
                    padding: 14,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      playTone('flip');
                      setFlippedCardId(isFlipped ? null : card.id);
                    }}
                    style={{
                      width: '100%',
                      border: 'none',
                      background: 'transparent',
                      textAlign: 'left',
                      fontFamily: 'inherit',
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <span style={{ fontSize: 11, fontWeight: 800, color: isFlipped ? '#2563eb' : '#64748b' }}>
                        {isFlipped ? 'JAWAPAN' : 'SOALAN / KONSEP'}
                      </span>
                      <RotateCw size={14} color="#64748b" />
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', lineHeight: 1.45 }}>
                      {isFlipped ? card.back : card.front}
                    </div>
                    {isFlipped && card.detail && (
                      <div style={{ fontSize: 12, color: '#334155', marginTop: 6, lineHeight: 1.45 }}>
                        {card.detail}
                      </div>
                    )}
                  </button>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                    <button
                      type="button"
                      onClick={() =>
                        handleToggleSpeak(
                          `card-${card.id}`,
                          isFlipped ? `${card.back}. ${card.detail || ''}` : card.front,
                          studyData.subject.id
                        )
                      }
                      style={{
                        border: 'none',
                        borderRadius: 999,
                        padding: '5px 10px',
                        fontSize: 11,
                        fontWeight: 700,
                        fontFamily: 'inherit',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        background: speakingKey === `card-${card.id}` ? '#2563eb' : '#f1f5f9',
                        color: speakingKey === `card-${card.id}` ? '#ffffff' : '#334155',
                      }}
                    >
                      <Volume2 size={12} /> {speakingKey === `card-${card.id}` ? 'Berhenti' : 'Dengar'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleMastered(card.id)}
                      style={{
                        border: 'none',
                        borderRadius: 999,
                        padding: '5px 11px',
                        fontSize: 12,
                        fontWeight: 700,
                        fontFamily: 'inherit',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        background: isMastered ? '#16a34a' : '#e2e8f0',
                        color: isMastered ? '#ffffff' : '#334155',
                      }}
                    >
                      <CheckCircle2 size={14} /> {isMastered ? 'Sudah Faham' : 'Tanda Faham'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Senarai Subjek untuk Baca Nota
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #16a34a 0%, #0d9488 100%)',
          color: '#ffffff',
          border: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Layers size={18} />
          <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 0.4 }}>
            MODUL NOTA & AUDIO INTERAKTIF
          </span>
        </div>
        <h2 style={{ margin: '0 0 4px', fontSize: 20, fontWeight: 800 }}>
          Nota, Audio & Kad Imbas Mengikut Bab
        </h2>
        <p style={{ margin: 0, fontSize: 13, opacity: 0.92 }}>
          Dengar bacaan nota, teroka peribahasa & cerita pendek, pusing kad imbas dan uji kefahaman anda.
        </p>
      </div>

      {/* Syllabus Switcher */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {SYLLABI.map((item) => {
          const active = selectedSyllabus === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectSyllabus(item.id);
                setSelectedSubjectId(null);
              }}
              style={{
                padding: '10px 12px',
                borderRadius: 14,
                border: active ? '2px solid #16a34a' : '1.5px solid var(--border)',
                background: active ? '#f0fdf4' : '#ffffff',
                color: active ? '#14532d' : 'var(--text)',
                fontFamily: 'inherit',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div style={{ fontWeight: 800, fontSize: 13 }}>
                {item.emoji} {item.name}
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>
                {item.badge}
              </div>
            </button>
          );
        })}
      </div>

      {/* Year Tabs */}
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

      {/* Subjects */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {subjects.map((sub) => (
          <button
            key={sub.id}
            type="button"
            className="card"
            onClick={() => {
              setSelectedSubjectId(sub.id);
              setActiveBabIdx(0);
              setFlippedCardId(null);
              setStoryAnswer(null);
            }}
            style={{
              width: '100%',
              textAlign: 'left',
              cursor: 'pointer',
              fontFamily: 'inherit',
              padding: '14px 16px',
              background: sub.tint,
              borderColor: sub.border,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 26 }}>{sub.emoji}</span>
              <div>
                <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--text)' }}>
                  {sub.name}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                  3 Bab Nota • Audio 🔊 • Kad Imbas
                </div>
              </div>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                color: sub.accent,
                background: '#ffffff',
                padding: '6px 10px',
                borderRadius: 999,
              }}
            >
              Buka Nota →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
