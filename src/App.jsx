import { useEffect, useState } from 'react';
import { BarChart3, BookOpen, Gamepad2, Home, Layers } from 'lucide-react';
import Onboarding from './components/Onboarding';
import HomeTab from './components/HomeTab';
import NotesTab from './components/NotesTab';
import QuizSelectTab from './components/QuizSelectTab';
import GamesTab from './components/GamesTab';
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
  masteredCards: [],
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
      masteredCards: [],
    });
    setQuizYear(year);
    setActiveTab('home');
  };

  const handleStartQuiz = (year, subjectId, chosenSyllabus = syllabus, chapterIndex = null) => {
    setActiveQuiz({ year, subjectId, syllabus: chosenSyllabus, chapterIndex });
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

  const handleToggleMastered = (cardId) => {
    setProfile((prev) => {
      const current = prev.masteredCards || [];
      const exists = current.includes(cardId);
      return {
        ...prev,
        masteredCards: exists ? current.filter((id) => id !== cardId) : [...current, cardId],
      };
    });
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
        chapterIndex={activeQuiz.chapterIndex}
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

        {activeTab === 'notes' && (
          <NotesTab
            selectedSyllabus={syllabus}
            onSelectSyllabus={setSyllabus}
            selectedYear={quizYear}
            onSelectYear={setQuizYear}
            masteredCards={profile.masteredCards || []}
            onToggleMastered={handleToggleMastered}
            onStartChapterQuiz={handleStartQuiz}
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

        {activeTab === 'games' && (
          <GamesTab
            selectedSyllabus={syllabus}
            onSelectSyllabus={setSyllabus}
            selectedYear={quizYear}
            onSelectYear={setQuizYear}
            onFinishGame={handleQuizFinish}
          />
        )}

        {activeTab === 'stats' && (
          <StatsTab profile={profile} onOpenParent={() => setActiveTab('parent')} />
        )}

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
          className={`nav-item ${activeTab === 'notes' ? 'active' : ''}`}
          onClick={() => setActiveTab('notes')}
        >
          <Layers size={20} />
          <span>Nota</span>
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
          className={`nav-item ${activeTab === 'games' ? 'active' : ''}`}
          onClick={() => setActiveTab('games')}
        >
          <Gamepad2 size={20} />
          <span>Game</span>
        </button>
        <button
          type="button"
          className={`nav-item ${activeTab === 'stats' || activeTab === 'parent' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          <BarChart3 size={20} />
          <span>Prestasi</span>
        </button>
      </nav>
    </div>
  );
}
