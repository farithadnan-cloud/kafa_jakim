import { useEffect, useState } from 'react';
import { BarChart3, BookOpen, Home, Users } from 'lucide-react';
import Onboarding from './components/Onboarding';
import HomeTab from './components/HomeTab';
import QuizSelectTab from './components/QuizSelectTab';
import ActiveQuiz from './components/ActiveQuiz';
import StatsTab from './components/StatsTab';
import ParentTab from './components/ParentTab';

const STORAGE_KEY = 'kafa-jais-kssr-progress';

const DEFAULT_PROFILE = {
  onboarded: false,
  name: '',
  year: 1,
  stars: 0,
  attempts: [],
};

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('kafa-jakim-progress');
    if (!raw) return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export default function App() {
  const [profile, setProfile] = useState(loadProfile);
  const [activeTab, setActiveTab] = useState('home');
  const [syllabus, setSyllabus] = useState('jais');
  const [quizYear, setQuizYear] = useState(() => loadProfile().year || 1);
  const [activeQuiz, setActiveQuiz] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage quota errors
    }
  }, [profile]);

  const handleOnboardingComplete = ({ name, year }) => {
    setProfile({
      onboarded: true,
      name,
      year,
      stars: 0,
      attempts: [],
    });
    setQuizYear(year);
    setActiveTab('home');
  };

  const handleStartQuiz = (year, subjectId, chosenSyllabus = syllabus) => {
    setActiveQuiz({ year, subjectId, syllabus: chosenSyllabus });
  };

  const handleQuizFinish = (result) => {
    setProfile((prev) => ({
      ...prev,
      stars: prev.stars + result.starsEarned,
      attempts: [
        {
          ...result,
          date: new Date().toISOString(),
        },
        ...(prev.attempts || []),
      ],
    }));
  };

  const handleChangeYear = (year) => {
    setProfile((prev) => ({ ...prev, year }));
    setQuizYear(year);
  };

  const handleResetProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('kafa-jakim-progress');
    setProfile(DEFAULT_PROFILE);
    setActiveQuiz(null);
    setActiveTab('home');
  };

  if (!profile.onboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  if (activeQuiz) {
    return (
      <ActiveQuiz
        year={activeQuiz.year}
        subjectId={activeQuiz.subjectId}
        syllabus={activeQuiz.syllabus}
        onExit={() => setActiveQuiz(null)}
        onFinish={handleQuizFinish}
      />
    );
  }

  return (
    <div className="app-shell">
      <main className="page-content">
        {activeTab === 'home' && (
          <HomeTab
            profile={profile}
            syllabus={syllabus}
            onChangeSyllabus={setSyllabus}
            onStartQuiz={handleStartQuiz}
            onGoToQuizTab={() => {
              setQuizYear(profile.year);
              setActiveTab('quiz');
            }}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizSelectTab
            selectedSyllabus={syllabus}
            onSelectSyllabus={setSyllabus}
            selectedYear={quizYear}
            onSelectYear={setQuizYear}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {activeTab === 'stats' && <StatsTab profile={profile} />}

        {activeTab === 'parent' && (
          <ParentTab
            profile={profile}
            onChangeYear={handleChangeYear}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      <nav className="bottom-nav" aria-label="Navigasi utama">
        <button
          type="button"
          className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <Home size={20} />
          <span>Utama</span>
        </button>
        <button
          type="button"
          className={`nav-item ${activeTab === 'quiz' ? 'active' : ''}`}
          onClick={() => setActiveTab('quiz')}
        >
          <BookOpen size={20} />
          <span>Kuiz</span>
        </button>
        <button
          type="button"
          className={`nav-item ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          <BarChart3 size={20} />
          <span>Prestasi</span>
        </button>
        <button
          type="button"
          className={`nav-item ${activeTab === 'parent' ? 'active' : ''}`}
          onClick={() => setActiveTab('parent')}
        >
          <Users size={20} />
          <span>Ibu Bapa</span>
        </button>
      </nav>
    </div>
  );
}
