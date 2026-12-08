import { ChevronRight, Play } from 'lucide-react';
import { getSubjectsForYear, SYLLABI, YEARS } from '../data';

export default function QuizSelectTab({
  selectedSyllabus,
  onSelectSyllabus,
  selectedYear,
  onSelectYear,
  onStartQuiz,
}) {
  const subjects = getSubjectsForYear(selectedYear, selectedSyllabus);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Pilih Silibus */}
      <div>
        <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 10 }}>Pilih Silibus</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {SYLLABI.map((item) => {
            const active = selectedSyllabus === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSyllabus(item.id)}
                className="card"
                style={{
                  width: '100%',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  padding: '14px 16px',
                  background: active
                    ? 'linear-gradient(135deg, #eff6ff 0%, #f5f3ff 100%)'
                    : '#ffffff',
                  border: active ? '2px solid #2563eb' : '1.5px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      background: '#ffffff',
                      border: '1px solid #dbeafe',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 22,
                      flexShrink: 0,
                    }}
                  >
                    {item.emoji}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--text)' }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>{item.subtitle}</div>
                  </div>
                </div>
                <ChevronRight size={20} color={active ? '#2563eb' : '#94a3b8'} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Year Selector */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontWeight: 800, fontSize: 14 }}>Pilih Tahun</span>
          {selectedSyllabus === 'jais' && selectedYear === 5 && (
            <span className="upkk-pill">⭐ Tahun Peperiksaan UPKK</span>
          )}
          {selectedSyllabus === 'jais' && selectedYear === 6 && (
            <span className="upkk-pill">🎓 Tahun Peperiksaan PSRA JAIS</span>
          )}
        </div>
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
      </div>

      {/* Full Subject List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {subjects.map((sub) => (
          <div
            key={sub.id}
            className="card"
            style={{
              padding: '14px 16px',
              background: sub.tint,
              borderColor: sub.border,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, minWidth: 0 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  background: '#ffffff',
                  border: `1px solid ${sub.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                  flexShrink: 0,
                }}
              >
                {sub.emoji}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: 15 }}>{sub.name}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{sub.topic}</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: sub.accent,
                      background: '#ffffff',
                      padding: '2px 8px',
                      borderRadius: 999,
                    }}
                  >
                    {sub.questionCount} Soalan
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: '#475569',
                      background: 'rgba(255,255,255,0.8)',
                      padding: '2px 8px',
                      borderRadius: 999,
                    }}
                  >
                    📚 {sub.ref}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              style={{
                width: 'auto',
                padding: '10px 14px',
                fontSize: 13,
                flexShrink: 0,
              }}
              onClick={() => onStartQuiz(selectedYear, sub.id, selectedSyllabus)}
            >
              <Play size={14} fill="#fff" /> Mula
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
