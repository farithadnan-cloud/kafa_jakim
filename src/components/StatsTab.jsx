import { Award, CheckCircle2, History, Target, Users } from 'lucide-react';
import { calculateLevel } from '../data';

export default function StatsTab({ profile, onOpenParent }) {
  const levelInfo = calculateLevel(profile.stars);
  const attempts = profile.attempts || [];
  const totalQuestions = attempts.reduce((acc, item) => acc + item.total, 0);
  const totalCorrect = attempts.reduce((acc, item) => acc + item.correct, 0);
  const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Level Banner */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
          color: '#ffffff',
          border: 'none',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.9 }}>PENCAPAIAN SEMASA</div>
            <div style={{ fontSize: 26, fontWeight: 800 }}>Level {levelInfo.level}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 22, fontWeight: 800 }}>⭐ {profile.stars}</div>
            <div style={{ fontSize: 12, opacity: 0.9 }}>Jumlah Bintang</div>
          </div>
        </div>
        <div className="progress-track" style={{ background: 'rgba(255,255,255,0.25)' }}>
          <div
            className="progress-fill"
            style={{ width: `${levelInfo.progressPercent}%`, background: '#fde047' }}
          />
        </div>
        <div style={{ fontSize: 12, marginTop: 8, opacity: 0.95 }}>
          {levelInfo.toNextLevel} bintang lagi ke Level {levelInfo.level + 1}
        </div>
      </div>

      {onOpenParent && (
        <button
          type="button"
          className="btn-secondary"
          style={{ width: '100%' }}
          onClick={onOpenParent}
        >
          <Users size={16} /> Buka Paparan Ibu Bapa & Tukar Tahun
        </button>
      )}

      {/* 3 Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        <div className="card" style={{ padding: 14, textAlign: 'center' }}>
          <Award size={20} color="#2563eb" style={{ marginBottom: 4 }} />
          <div style={{ fontSize: 20, fontWeight: 800 }}>{attempts.length}</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 700 }}>Kuiz Selesai</div>
        </div>
        <div className="card" style={{ padding: 14, textAlign: 'center' }}>
          <Target size={20} color="#16a34a" style={{ marginBottom: 4 }} />
          <div style={{ fontSize: 20, fontWeight: 800 }}>{accuracy}%</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 700 }}>Ketepatan</div>
        </div>
        <div className="card" style={{ padding: 14, textAlign: 'center' }}>
          <CheckCircle2 size={20} color="#d97706" style={{ marginBottom: 4 }} />
          <div style={{ fontSize: 20, fontWeight: 800 }}>{totalCorrect}</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 700 }}>Jumlah Betul</div>
        </div>
      </div>

      {/* History */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <History size={18} color="#475569" />
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>Sejarah Kuiz</h3>
        </div>

        {attempts.length === 0 ? (
          <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)' }}>
            Belum ada kuiz diselesaikan. Pilih mana-mana subjek KAFA JAKIM untuk mula mengumpul bintang!
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {attempts.slice(0, 15).map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 12px',
                  borderRadius: 14,
                  background: '#f8fafc',
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 22 }}>{item.emoji}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>
                      {item.subjectName} (Thn {item.year})
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                      {new Date(item.date).toLocaleDateString('ms-MY', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 800, fontSize: 14, color: '#16a34a' }}>
                    {item.correct}/{item.total}
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#d97706' }}>
                    +{item.starsEarned} ⭐
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
