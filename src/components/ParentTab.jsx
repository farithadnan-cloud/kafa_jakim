import { RotateCcw, ShieldCheck } from 'lucide-react';
import { calculateLevel, JAIS_SUBJECTS, KSSR_SUBJECTS, YEARS } from '../data';

export default function ParentTab({ profile, onChangeYear, onResetProgress }) {
  const attempts = profile.attempts || [];
  const levelInfo = calculateLevel(profile.stars);
  const totalQuestions = attempts.reduce((acc, item) => acc + item.total, 0);
  const totalCorrect = attempts.reduce((acc, item) => acc + item.correct, 0);
  const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  const renderSubjectList = (title, list) => (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <ShieldCheck size={18} color="#2563eb" />
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>{title}</h3>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {list.map((sub) => {
          const subAttempts = attempts.filter((a) => a.subjectId === sub.id);
          const subTotal = subAttempts.reduce((acc, a) => acc + a.total, 0);
          const subCorrect = subAttempts.reduce((acc, a) => acc + a.correct, 0);
          const pct = subTotal > 0 ? Math.round((subCorrect / subTotal) * 100) : 0;

          return (
            <div
              key={sub.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 10px',
                borderRadius: 12,
                background: '#f8fafc',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span>{sub.emoji}</span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{sub.shortName}</span>
              </div>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: subTotal > 0 ? '#16a34a' : 'var(--muted)',
                }}
              >
                {subTotal > 0 ? `${pct}% (${subAttempts.length}x)` : 'Belum dicuba'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Child Profile */}
      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
            color: '#ffffff',
            fontSize: 22,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {profile.name.charAt(0).toUpperCase()}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 18 }}>{profile.name}</div>
          <div style={{ fontSize: 13, color: 'var(--muted)' }}>
            KAFA JAIS & KSSR • Tahun {profile.year} • Level {levelInfo.level}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="card" style={{ padding: 14 }}>
          <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>Kuiz Diselesaikan</div>
          <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>{attempts.length}</div>
        </div>
        <div className="card" style={{ padding: 14 }}>
          <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>Ketepatan Keseluruhan</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#16a34a', marginTop: 4 }}>{accuracy}%</div>
        </div>
      </div>

      {renderSubjectList('Liputan 10 Subjek KAFA JAIS', JAIS_SUBJECTS)}
      {renderSubjectList('Liputan 8 Subjek Sekolah Rendah (KSSR)', KSSR_SUBJECTS)}

      {/* Change Year */}
      <div className="card">
        <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 10 }}>
          Tukar Tahun Murid
        </div>
        <div className="year-tabs">
          {YEARS.map((item) => (
            <button
              key={item.year}
              type="button"
              className={`year-tab ${profile.year === item.year ? 'active' : ''}`}
              onClick={() => onChangeYear(item.year)}
            >
              {item.short}
            </button>
          ))}
        </div>
      </div>

      {/* Reset */}
      <button
        type="button"
        className="btn-secondary"
        style={{ color: '#dc2626', borderColor: '#fecaca', width: '100%' }}
        onClick={onResetProgress}
      >
        <RotateCcw size={16} /> Set Semula Profil & Kemajuan
      </button>
    </div>
  );
}
