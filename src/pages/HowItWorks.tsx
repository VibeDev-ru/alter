import { IconCamera, IconShirt, IconGrid, IconChevronRight } from '../components/icons'

interface HowItWorksProps {
  onBack: () => void
}

export default function HowItWorks({ onBack }: HowItWorksProps) {
  const steps = [
    {
      icon: <IconCamera className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Загрузи своё фото',
      desc: 'Сделай фото в полный рост и загрузи его в приложение. AI автоматически уберёт фон.',
    },
    {
      icon: <IconShirt className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Добавь вещи из гардероба',
      desc: 'Загружай фотографии своей одежды. Разложи их по категориям: верх, низ, обувь, аксессуары.',
    },
    {
      icon: <IconGrid className="w-6 h-6 md:w-8 md:h-8" />,
      title: 'Собирай образы',
      desc: 'Перетаскивай вещи на своё фото, меняй размер, поворачивай. Создавай уникальные луки за секунды.',
    },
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

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-16 animate-fadeInUp">
        <h1 className="text-2xl md:text-5xl font-light text-center mb-2 md:mb-4">
          Как это <span className="font-medium accent-text">работает</span>
        </h1>
        <p className="text-center text-secondary text-sm md:text-base mb-8 md:mb-12 max-w-lg mx-auto">
          Три простых шага, чтобы создать свой идеальный образ
        </p>

        <div className="space-y-4 md:space-y-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="flex flex-col md:flex-row items-center gap-4 md:gap-6 bg-card rounded-2xl border border-theme p-5 md:p-8 shadow-theme hover-lift transition-all duration-300 animate-fadeInUp"
              style={{ animationDelay: `${0.2 + index * 0.15}s` }}
            >
              <div className="flex-shrink-0 w-14 h-14 md:w-20 md:h-20 rounded-full flex items-center justify-center" style={{ background: 'var(--accent-color)', color: '#121212' }}>
                {step.icon}
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-base md:text-xl font-medium text-primary">
                  {index + 1}. {step.title}
                </h3>
                <p className="text-secondary text-sm md:text-base mt-0.5 md:mt-1">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 md:mt-12 animate-fadeInUp delay-300">
          <button 
            onClick={onBack}
            className="px-6 md:px-8 py-2.5 md:py-3 accent-bg text-[#121212] font-medium rounded-lg hover:scale-105 transition-all duration-300 shadow-lg accent-shadow flex items-center gap-2 mx-auto text-sm md:text-base"
          >
            Начать создавать образы
            <IconChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}