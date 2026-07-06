import { useState } from 'react'
import { IconUser, IconCamera, IconGrid, IconShirt, IconCheck, IconChevronRight } from '../components/icons'

interface SubscribeProps {
  onBack: () => void
  onActivate: () => void
}

export default function Subscribe({ onBack, onActivate }: SubscribeProps) {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = () => {
    window.open('https://t.me/VibeDev_rus', '_blank')
    setSubscribed(true)
  }

  const handleConfirm = () => {
    localStorage.setItem('alter_pro', 'true')
    onActivate()
    alert('✅ PRO активирован!')
  }

  const features = [
    { icon: <IconGrid className="w-5 h-5" />, text: 'Безлимит образов' },
    { icon: <IconShirt className="w-5 h-5" />, text: 'Безлимит вещей' },
    { icon: <IconCamera className="w-5 h-5" />, text: 'AI-удаление фона' },
  ]

  return (
    <div className="min-h-screen bg-primary text-primary animate-fadeIn">
      
      <header className="flex items-center justify-between px-4 md:px-12 py-3 md:py-5 border-b border-theme">
        <div className="flex items-center gap-3 md:gap-4">
          <button 
            onClick={onBack} 
            className="text-secondary hover:text-primary transition-colors p-1.5 md:p-2 -ml-2 rounded-lg hover:bg-hover"
          >
            <IconChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <span className="text-xl md:text-2xl font-bold tracking-tight text-primary">ALTER</span>
          <span className="text-[8px] md:text-[10px] text-muted tracking-[0.15em] font-light">STUDIO</span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 md:px-6 py-8 md:py-16 animate-fadeInUp">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-accent-color/10 text-accent-color mb-4 md:mb-6 animate-scaleIn">
            <IconGrid className="w-8 h-8 md:w-10 md:h-10" />
          </div>
          <h1 className="text-3xl md:text-5xl font-light">
            Получи <span className="font-medium accent-text">PRO</span>
          </h1>
          <p className="text-secondary text-sm md:text-base mt-2 md:mt-3">
            Подпишись на канал и получи доступ ко всем фичам
          </p>
        </div>

        <div className="bg-card rounded-2xl border border-theme p-5 md:p-8 shadow-theme hover-lift transition-all duration-300 animate-fadeInUp delay-200">
          <h2 className="text-lg md:text-xl font-medium text-center mb-4 md:mb-6">Что ты получишь</h2>

          <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
            {features.map((feature, i) => (
              <li 
                key={i} 
                className="flex items-center gap-3 md:gap-4 text-secondary text-sm md:text-base p-2 md:p-3 rounded-xl bg-primary/30 hover:bg-primary/50 transition-colors animate-fadeInUp"
                style={{ animationDelay: `${0.3 + i * 0.1}s` }}
              >
                <span className="text-accent-color">{feature.icon}</span>
                {feature.text}
              </li>
            ))}
          </ul>

          {!subscribed ? (
            <button
              onClick={handleSubscribe}
              className="w-full py-3 md:py-3.5 accent-bg text-[#121212] font-medium rounded-xl hover:scale-[1.02] transition-all duration-300 shadow-lg accent-shadow flex items-center justify-center gap-2 text-sm md:text-base"
            >
              <IconUser className="w-5 h-5" />
              Подписаться на канал
            </button>
          ) : (
            <div className="space-y-4 text-center">
              <p className="text-secondary text-sm flex items-center justify-center gap-2">
                <span className="text-green-500 text-xl">✅</span>
                Ты перешёл в канал
              </p>
              <p className="text-muted text-xs">
                Подпишись и возвращайся, чтобы активировать PRO
              </p>
              <button
                onClick={handleConfirm}
                className="w-full py-3 md:py-3.5 accent-bg text-[#121212] font-medium rounded-xl hover:scale-[1.02] transition-all duration-300 shadow-lg accent-shadow flex items-center justify-center gap-2 text-sm md:text-base"
              >
                <IconCheck className="w-5 h-5" />
                Я подписался ✅
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 md:mt-8 text-center text-xs md:text-sm text-muted/50">
          Подписка бесплатная. Отписаться можно в любой момент.
        </div>
      </div>
    </div>
  )
}