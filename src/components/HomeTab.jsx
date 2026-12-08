import { ArrowRight, Play, Star, Trophy } from 'lucide-react';
import { calculateLevel, getDailyChallenge, getSubjectsForYear } from '../data';

export default function HomeTab({ profile, onStartQuiz, onGoToQuizTab }) {
  const subjects = getSubjectsForYear(profile.year);
  const daily = getDailyChallenge(profile.year);
  const levelInfo = calculateLevel(profile.stars);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Greeting Card */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
          color: '#ffffff',
          border: 'none',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              fontSize: 11,
              fontWeight: 700,
              background: 'rgba(255,255,255,0.16)',
              padding: '4px 10px',
              borderRadius: 999,
              marginBottom: 8,
            }}
          >
            Silibus JAKIM • Tahun {profile.year} {profile.year === 5 ? '(UPKK)' : ''}
          </span>
          <h2 style={{ margin: '0 0 4px', fontSize: 21, fontWeight: 800 }}>
            Assalamualaikum, {profile.name}! 👋
          </h2>
          <p style={{ margin: 0, fontSize: 13, color: '#cbd5e1' }}>
            Jom kumpul bintang & kuasai semua 9 subjek KAFA hari ini.
          </p>
        </div>
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 18,
            background: 'rgba(255,255,255,0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 32,
            flexShrink: 0,
          }}
        >
          🕌
        </div>
      </div>

      {/* Daily Challenge */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #fef9c3 0%, #fef3c7 100%)',
          borderColor: '#fde68a',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontSize: 11, fontWeight: 800, color: '#b45309', letterSpacing: 0.6 }}>
            ⚡ CABARAN HARIAN
          </span>
          <span className="upkk-pill">
            <Star size={12} fill="#d97706" /> +{daily.bonusStars} Bintang
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <h3 style={{ margin: '0 0 4px', fontSize: 18, fontWeight: 800, color: '#78350f' }}>
              {daily.subject.emoji} {daily.subject.shortName}
            </h3>
            <p style={{ margin: 0, fontSize: 13, color: '#92400e' }}>
              {daily.topic} • {daily.questionCount} Soalan
            </p>
          </div>
          <button
            type="button"
            className="btn-primary"
            style={{ width: 'auto', padding: '10px 14px', fontSize: 13 }}
            onClick={() => onStartQuiz(profile.year, daily.subject.id)}
          >
            <Play size={15} fill="#fff" /> Main
          </button>
        </div>
      </div>

      {/* Primary CTA */}
      <button type="button" className="btn-primary" onClick={onGoToQuizTab}>
        Mula Kuiz Baru — Pilih Subjek JAKIM <ArrowRight size={18} />
      </button>

      {/* Progress */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Trophy size={18} color="#d97706" />
            <span style={{ fontWeight: 800, fontSize: 15 }}>Kemajuan Saya</span>
          </div>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#16a34a' }}>
            Level {levelInfo.level} • {profile.stars} Bintang
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${levelInfo.progressPercent}%` }} />
        </div>
        <p style={{ margin: '8px 0 0', fontSize: 12, color: 'var(--muted)' }}>
          {levelInfo.toNextLevel} bintang lagi untuk naik ke Level {levelInfo.level + 1}
        </p>
      </div>

      {/* Quick Subjects */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <h3 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>
            Semua Subjek KAFA JAKIM ({subjects.length})
          </h3>
          <button
            type="button"
            onClick={onGoToQuizTab}
            style={{
              border: 'none',
              background: 'none',
              color: '#2563eb',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            Tukar Tahun
          </button>
        </div>
        <div className="subject-grid">
          {subjects.map((sub) => (
            <button
              key={sub.id}
              type="button"
              className="subject-card"
              style={{ background: sub.tint, borderColor: sub.border }}
              onClick={() => onStartQuiz(profile.year, sub.id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <span style={{ fontSize: 26 }}>{sub.emoji}</span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: sub.accent,
                    background: 'rgba(255,255,255,0.75)',
                    padding: '3px 8px',
                    borderRadius: 999,
                  }}
                >
                  {sub.questionCount} Soalan
                </span>
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 14, color: 'var(--text)' }}>{sub.shortName}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{sub.upkkNote}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
