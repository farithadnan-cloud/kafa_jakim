import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { YEARS } from '../data';

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [year, setYear] = useState(null);

  const handleNext = (e) => {
    e.preventDefault();
    if (step === 1 && name.trim()) {
      setStep(2);
    }
  };

  const handleFinish = () => {
    if (name.trim() && year) {
      onComplete({ name: name.trim(), year });
    }
  };

  return (
    <div className="app-shell" style={{ justifyContent: 'center', padding: '24px 20px' }}>
      <div className="card" style={{ padding: '28px 22px', textAlign: 'center' }}>
        <div style={{ marginBottom: 14 }}>
          <span className="jakim-badge">
            <Sparkles size={14} /> KAFA JAIS & Sekolah Rendah (KSSR)
          </span>
        </div>

        <div style={{ fontSize: 64, lineHeight: 1.1, marginBottom: 10 }}>
          {step === 1 ? '👋' : '🎉'}
        </div>

        {step === 1 ? (
          <form onSubmit={handleNext}>
            <h1 style={{ margin: '0 0 8px', fontSize: 24, fontWeight: 800 }}>
              Assalamualaikum!
            </h1>
            <p style={{ margin: '0 0 22px', color: 'var(--muted)', fontSize: 15 }}>
              Selamat datang ke Aplikasi Pembelajaran KAFA JAIS & Sekolah Rendah. Siapa nama anda?
            </p>
            <input
              id="student-name"
              name="studentName"
              type="text"
              placeholder="Masukkan nama anda"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              style={{
                width: '100%',
                padding: '14px 16px',
                borderRadius: 14,
                border: '2px solid var(--border)',
                fontSize: 16,
                fontFamily: 'inherit',
                fontWeight: 600,
                marginBottom: 16,
                outline: 'none',
              }}
            />
            <button type="submit" className="btn-primary" disabled={!name.trim()}>
              Seterusnya <ArrowRight size={18} />
            </button>
          </form>
        ) : (
          <div>
            <h1 style={{ margin: '0 0 8px', fontSize: 24, fontWeight: 800 }}>
              Hai, {name.trim()}!
            </h1>
            <p style={{ margin: '0 0 20px', color: 'var(--muted)', fontSize: 15 }}>
              Anda di tahun berapa sekarang? (Thn 5: UPKK • Thn 6: PSRA)
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 10,
                marginBottom: 20,
              }}
            >
              {YEARS.map((item) => {
                const active = year === item.year;
                return (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => setYear(item.year)}
                    style={{
                      padding: '14px 8px',
                      borderRadius: 16,
                      border: active ? '2px solid #16a34a' : '1.5px solid var(--border)',
                      background: active ? '#dcfce7' : '#ffffff',
                      color: active ? '#14532d' : 'var(--text)',
                      fontFamily: 'inherit',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <span style={{ fontSize: 20, fontWeight: 800 }}>{item.year}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: active ? '#15803d' : 'var(--muted)' }}>
                      {item.isUpkk ? 'UPKK' : item.isPsra ? 'PSRA' : item.stage}
                    </span>
                  </button>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setStep(1)}
                style={{ flex: '0 0 auto' }}
              >
                Kembali
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={!year}
                onClick={handleFinish}
              >
                Mula Belajar! 🚀
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
