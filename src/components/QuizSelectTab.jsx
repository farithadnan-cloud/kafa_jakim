import { ChevronRight, Play } from 'lucide-react';
import { getSubjectsForYear, YEARS } from '../data';

export default function QuizSelectTab({ selectedYear, onSelectYear, onStartQuiz }) {
  const subjects = getSubjectsForYear(selectedYear);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Syllabus Header Card (inspired by JAKIM pill card) */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #eff6ff 0%, #f5f3ff 100%)',
          borderColor: '#bfdbfe',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 46,
              height: 46,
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
            🕋
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>JAKIM</div>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>
              Silibus Kebangsaan • Semua 9 Subjek KAFA
            </div>
          </div>
        </div>
        <ChevronRight size={20} color="#64748b" />
      </div>

      {/* Year Selector */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontWeight: 800, fontSize: 14 }}>Pilih Tahun</span>
          {selectedYear === 5 && <span className="upkk-pill">⭐ Tahun Peperiksaan UPKK</span>}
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
                <div style={{ display: 'flex', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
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
                      background: 'rgba(255,255,255,0.75)',
                      padding: '2px 8px',
                      borderRadius: 999,
                    }}
                  >
                    {sub.upkkNote}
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
              onClick={() => onStartQuiz(selectedYear, sub.id)}
            >
              <Play size={14} fill="#fff" /> Mula
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
