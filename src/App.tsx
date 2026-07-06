import { useState } from 'react'
import ConstructorPage from './pages/ConstructorPage'
import HowItWorks from './pages/HowItWorks'
import Subscribe from './pages/Subscribe'
import { useTheme } from './context/ThemeContext'
import { useSubscription } from './hooks/useSubscription'
import { IconUser, IconCpu, IconInfinity, IconWardrobe, IconChevronRight } from './components/icons'

type Page = 'home' | 'constructor' | 'how-it-works' | 'subscribe'

function App() {
  const [page, setPage] = useState<Page>('home')
  const { theme, toggleTheme } = useTheme()
  const { isPro, activatePro } = useSubscription()

  if (page === 'constructor') {
    return <ConstructorPage onBack={() => setPage('home')} />
  }

  if (page === 'how-it-works') {
    return <HowItWorks onBack={() => setPage('home')} />
  }

  if (page === 'subscribe') {
    return <Subscribe onBack={() => setPage('home')} onActivate={activatePro} />
  }

  return (
    <div className="min-h-screen bg-primary text-primary flex flex-col transition-colors duration-300">
      
      <header className="flex items-center justify-between px-4 md:px-12 py-3 md:py-5 border-b border-theme transition-colors duration-300">
        <div className="flex items-center gap-2">
          <span className="text-xl md:text-2xl font-bold tracking-tight text-primary">ALTER</span>
          <span className="text-[8px] md:text-[10px] text-muted tracking-[0.15em] font-light">STUDIO</span>
        </div>
        <div className="flex items-center gap-2 md:gap-5">
          <button
            onClick={toggleTheme}
            className="relative w-8 h-8 md:w-10 md:h-10 rounded-full bg-secondary border border-theme hover:border-light transition-all duration-300 flex items-center justify-center overflow-hidden group hover-lift"
          >
            <div className="relative w-4 h-4 md:w-6 md:h-6">
              <svg className={`absolute inset-0 w-full h-full text-yellow-400 transition-all duration-500 ${theme === 'light' ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 rotate-90'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
              <svg className={`absolute inset-0 w-full h-full transition-all duration-500 ${theme === 'dark' ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 -rotate-90'}`} style={{ color: 'var(--accent-color)' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </div>
          </button>

          <button 
            onClick={() => window.open('https://www.donationalerts.com/r/alter_studio', '_blank')}
            className="hidden md:block px-3 py-1.5 text-sm text-secondary hover:text-accent-color transition-colors border border-theme hover:border-accent-color/30 rounded-lg"
          >
            Поддержать
          </button>

          <button 
            onClick={() => setPage('subscribe')}
            className={`px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-300 shadow-lg hover:scale-105 ${
              isPro 
                ? 'bg-secondary border border-theme text-primary' 
                : 'accent-bg text-[#121212]'
            }`}
          >
            {isPro ? '⭐ PRO' : 'PRO'}
          </button>

          <button 
            onClick={() => setPage('constructor')}
            className="hidden md:block px-5 py-2 text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105"
            style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}
          >
            Конструктор
          </button>
          
          <button 
            onClick={() => setPage('constructor')}
            className="md:hidden px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-300 hover:scale-105"
            style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}
          >
            🎨
          </button>
        </div>
      </header>

      <div className="flex-1 flex items-center px-4 md:px-12 py-6 md:py-8">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          
          <div className="animate-fadeInUp">
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] tracking-tight">
              ALTER — <br />
              <span className="font-medium accent-text">это твой стиль</span>
            </h1>
            <p className="text-secondary text-sm md:text-base mt-3 md:mt-5 max-w-sm leading-relaxed">
              Загрузи своё фото и добавляй одежду. Примеряй вещи за секунды.
            </p>
            
            <div className="flex flex-wrap gap-2 md:gap-3 mt-6 md:mt-8">
              <button 
                onClick={() => setPage('constructor')}
                className="px-5 md:px-7 py-2.5 md:py-3 accent-bg text-[#121212] font-medium rounded-lg hover:scale-105 transition-all duration-300 shadow-lg accent-shadow flex items-center gap-2 text-sm md:text-base"
              >
                Собрать образ
                <IconChevronRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setPage('how-it-works')}
                className="px-5 md:px-7 py-2.5 md:py-3 border border-theme text-secondary rounded-lg hover:bg-secondary hover:text-primary transition-all duration-300 hover:scale-105 hover:shadow-lg text-sm md:text-base"
              >
                Как это работает
              </button>
            </div>

            <div className="flex gap-4 md:gap-8 mt-8 md:mt-10 pt-6 md:pt-8 border-t border-theme">
              <div className="text-center">
                <IconCpu className="w-5 h-5 md:w-6 md:h-6 text-accent-color mx-auto" />
                <p className="text-[8px] md:text-[10px] text-muted uppercase tracking-wider mt-1">Удаление фона</p>
              </div>
              <div className="text-center">
                <IconInfinity className="w-5 h-5 md:w-6 md:h-6 text-accent-color mx-auto" />
                <p className="text-[8px] md:text-[10px] text-muted uppercase tracking-wider mt-1">Образов</p>
              </div>
              <div className="text-center">
                <IconWardrobe className="w-5 h-5 md:w-6 md:h-6 text-accent-color mx-auto" />
                <p className="text-[8px] md:text-[10px] text-muted uppercase tracking-wider mt-1">Свои вещи</p>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-theme p-4 md:p-6 shadow-theme hover-lift transition-all duration-300 animate-fadeInUp delay-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[8px] md:text-[10px] text-muted tracking-[0.2em] uppercase">Как это работает</span>
            </div>
            <div className="aspect-[4/3] bg-primary rounded-xl flex flex-col items-center justify-center border border-theme">
              <IconUser className="w-12 h-12 md:w-16 md:h-16 text-accent-color/40 mb-3 md:mb-4" />
              <h3 className="text-base md:text-xl font-medium text-primary/90">Загрузи своё фото</h3>
              <p className="text-xs md:text-sm text-secondary">Добавляй вещи из своего гардероба</p>
            </div>
            <button 
              onClick={() => setPage('constructor')}
              className="w-full mt-3 md:mt-4 py-2 md:py-2.5 bg-secondary hover:bg-hover rounded-lg text-xs md:text-sm text-secondary hover:text-primary transition-colors border border-theme flex items-center justify-center gap-2"
            >
              Собрать свой образ
              <IconChevronRight className="w-3 h-3 md:w-4 md:h-4" />
            </button>
          </div>

        </div>
      </div>

      <footer className="border-t border-theme px-4 md:px-12 py-3 md:py-5 text-center text-[8px] md:text-[10px] text-muted/50">
        © 2026 ALTER STUDIO / VIBEDEV
      </footer>
    </div>
  )
}

export default App