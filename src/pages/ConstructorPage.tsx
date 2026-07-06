import { useState, useRef, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useSubscription } from '../hooks/useSubscription'
import { useRemoveBackground } from '../hooks/useRemoveBackground'
import { 
  IconChevronRight, 
  IconCamera, 
  IconUser, 
  IconGrid, 
  IconShirt,
  IconCpu,
  IconMenu,
  IconX,
} from '../components/icons'

interface ConstructorPageProps {
  onBack: () => void
}

type ClothingItem = {
  id: string
  name: string
  zone: string
  x: number
  y: number
  scale: number
  rotation: number
  zIndex: number
  image: string
}

const ZONES = {
  top: { label: 'Верх', x: 30, y: 16, w: 40, h: 30 },
  bottom: { label: 'Низ', x: 30, y: 48, w: 40, h: 28 },
  shoes: { label: 'Обувь', x: 30, y: 78, w: 40, h: 14 },
  bags: { label: 'Сумки', x: 72, y: 36, w: 20, h: 24 },
  accessories: { label: 'Аксессуары', x: 8, y: 26, w: 18, h: 24 },
  headwear: { label: 'Головные', x: 32, y: 3, w: 36, h: 14 },
  belt: { label: 'Пояса', x: 32, y: 44, w: 36, h: 6 },
  jewelry: { label: 'Украшения', x: 6, y: 16, w: 18, h: 20 },
}

const CATEGORIES = [
  { id: 'top', label: 'Верх', icon: <IconShirt className="w-4 h-4" />, zone: 'top' },
  { id: 'bottom', label: 'Низ', icon: <IconGrid className="w-4 h-4" />, zone: 'bottom' },
  { id: 'shoes', label: 'Обувь', icon: <IconGrid className="w-4 h-4" />, zone: 'shoes' },
  { id: 'bags', label: 'Сумки', icon: <IconGrid className="w-4 h-4" />, zone: 'bags' },
  { id: 'accessories', label: 'Аксессуары', icon: <IconGrid className="w-4 h-4" />, zone: 'accessories' },
  { id: 'headwear', label: 'Головные', icon: <IconGrid className="w-4 h-4" />, zone: 'headwear' },
  { id: 'belt', label: 'Пояса', icon: <IconGrid className="w-4 h-4" />, zone: 'belt' },
  { id: 'jewelry', label: 'Украшения', icon: <IconGrid className="w-4 h-4" />, zone: 'jewelry' },
]

const FREE_ZONES = ['bags']

export default function ConstructorPage({ onBack }: ConstructorPageProps) {
  const { theme, toggleTheme } = useTheme()
  const { 
    plan, 
    isPro, 
    useAI, 
    toggleAI, 
    canAddItem, 
    canCreateLook,
    getRemainingLooks, 
    incrementLooks 
  } = useSubscription()
  const { removeBg, isProcessing } = useRemoveBackground()
  
  const [items, setItems] = useState<ClothingItem[]>([])
  const [activeCategory, setActiveCategory] = useState('top')
  const [selectedItem, setSelectedItem] = useState<string | null>(null)
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [itemStart, setItemStart] = useState({ x: 0, y: 0 })
  const [showZones, setShowZones] = useState(true)
  const [lookName, setLookName] = useState('Мой образ')
  const [userPhoto, setUserPhoto] = useState<string | null>(null)
  const [showMobilePanel, setShowMobilePanel] = useState(false)
  const canvasRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const clothingInputRefs = useRef<Record<string, HTMLInputElement | null>>({})

  useEffect(() => {
    const saved = localStorage.getItem('alter_look')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setItems(parsed.items || [])
        setLookName(parsed.name || 'Мой образ')
        setUserPhoto(parsed.userPhoto || null)
      } catch (e) {}
    }
  }, [])

  const saveLook = () => {
    if (!canCreateLook()) {
      alert(`Достигнут лимит бесплатных образов (${getRemainingLooks()} осталось). Перейди на PRO!`)
      return
    }
    
    const data = { name: lookName, items, userPhoto, savedAt: new Date().toISOString() }
    localStorage.setItem('alter_look', JSON.stringify(data))
    incrementLooks()
    alert('✅ Образ сохранён!')
  }

  const handleUserPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    
    if (useAI && isPro) {
      const result = await removeBg(file)
      if (result) setUserPhoto(result)
    } else {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUserPhoto(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleClothingInputChange = async (e: React.ChangeEvent<HTMLInputElement>, zone: string) => {
    const file = e.target.files?.[0]
    if (!file) return
    
    if (!canAddItem(items.length)) {
      alert(`Достигнут лимит вещей (${5 - items.length} осталось). Перейди на PRO!`)
      e.target.value = ''
      return
    }
    
    let imageUrl: string
    
    if (useAI && isPro) {
      const result = await removeBg(file)
      if (!result) {
        e.target.value = ''
        return
      }
      imageUrl = result
    } else {
      imageUrl = await new Promise((resolve) => {
        const reader = new FileReader()
        reader.onload = (event) => {
          resolve(event.target?.result as string)
        }
        reader.readAsDataURL(file)
      })
    }
    
    const category = CATEGORIES.find(c => c.zone === zone)
    const newItem: ClothingItem = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 4),
      name: file.name.split('.')[0] || category?.label || 'Вещь',
      zone: zone,
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      zIndex: items.length + 1,
      image: imageUrl,
    }
    setItems([...items, newItem])
    setSelectedItem(newItem.id)
    e.target.value = ''
  }

  const removeUserPhoto = () => {
    if (confirm('Удалить своё фото?')) {
      setUserPhoto(null)
    }
  }

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id))
    if (selectedItem === id) setSelectedItem(null)
  }

  const handleItemClick = (id: string) => {
    setSelectedItem(selectedItem === id ? null : id)
  }

  // ============================================
  // 🔥 ОБРАБОТЧИКИ ДЛЯ МЫШИ И ТАЧА
  // ============================================
  const handleDragStart = (e: React.MouseEvent | React.TouchEvent, id: string) => {
    e.preventDefault()
    const item = items.find(i => i.id === id)
    if (!item) return
    setDraggingId(id)
    setSelectedItem(id)
    
    // Получаем координаты (для мыши и тача)
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    
    setDragStart({ x: clientX, y: clientY })
    setItemStart({ x: item.x, y: item.y })
  }

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!draggingId || !canvasRef.current) return
    
    // Получаем координаты (для мыши и тача)
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    
    const rect = canvasRef.current.getBoundingClientRect()
    const percentX = ((clientX - dragStart.x) / rect.width) * 100
    const percentY = ((clientY - dragStart.y) / rect.height) * 100
    
    const item = items.find(i => i.id === draggingId)
    if (!item) return
    
    if (FREE_ZONES.includes(item.zone)) {
      setItems(items.map(i => 
        i.id === draggingId 
          ? { ...i, x: Math.max(-30, Math.min(30, itemStart.x + percentX)), y: Math.max(-30, Math.min(30, itemStart.y + percentY)) }
          : i
      ))
    } else {
      setItems(items.map(i => 
        i.id === draggingId 
          ? { ...i, x: Math.max(-15, Math.min(15, itemStart.x + percentX)), y: Math.max(-15, Math.min(15, itemStart.y + percentY)) }
          : i
      ))
    }
  }

  const handleDragEnd = () => {
    setDraggingId(null)
  }

  // ============================================
  // 🔥 ОСТАЛЬНЫЕ ФУНКЦИИ
  // ============================================
  const changeScale = (id: string, delta: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, scale: Math.max(0.3, Math.min(3, item.scale + delta)) } : item
    ))
  }

  const changeRotation = (id: string, delta: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, rotation: (item.rotation + delta) % 360 } : item
    ))
  }

  const duplicateItem = (id: string) => {
    const item = items.find(i => i.id === id)
    if (!item) return
    const newItem = {
      ...item,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 4),
      x: item.x + 3,
      y: item.y + 3,
      zIndex: items.length + 1,
    }
    setItems([...items, newItem])
  }

  const clearAll = () => {
    if (items.length === 0 && !userPhoto) return
    if (confirm('Удалить все вещи и фото?')) {
      setItems([])
      setUserPhoto(null)
      setSelectedItem(null)
    }
  }

  const getZoneStyle = (zone: typeof ZONES[keyof typeof ZONES]) => ({
    left: `${zone.x}%`,
    top: `${zone.y}%`,
    width: `${zone.w}%`,
    height: `${zone.h}%`,
  })

  const getItemStyle = (item: ClothingItem) => {
    const zone = ZONES[item.zone as keyof typeof ZONES]
    if (!zone) return {}
    
    const fixedSize = 18.75
    const size = fixedSize * (item.scale || 1)
    
    const posX = zone.x + (zone.w - size) / 2 + (item.x || 0) * 0.5
    const posY = zone.y + (zone.h - size) / 2 + (item.y || 0) * 0.5
    
    return {
      left: `${Math.max(0, Math.min(100 - size, posX))}%`,
      top: `${Math.max(0, Math.min(100 - size, posY))}%`,
      width: `${size}%`,
      height: `${size * 1.1}%`,
      transform: `rotate(${item.rotation || 0}deg)`,
      zIndex: item.zIndex || 1,
    }
  }

  return (
    <div className="min-h-screen bg-primary text-primary flex flex-col transition-colors duration-300">
      
      <header className="flex items-center justify-between px-3 md:px-10 py-3 md:py-4 border-b border-theme flex-wrap gap-2 transition-colors duration-300">
        <div className="flex items-center gap-2 md:gap-4">
          <button onClick={onBack} className="text-secondary hover:text-primary transition-colors p-1.5 md:p-2 -ml-1 md:-ml-2 rounded-lg hover:bg-hover">
            <IconChevronRight className="w-4 h-4 md:w-5 md:h-5 rotate-180" />
          </button>
          <span className="text-base md:text-xl font-bold tracking-tight text-primary">ALTER</span>
          <span className="text-[8px] md:text-sm text-muted hidden md:block">/ Гардероб</span>
        </div>
        
        <div className="hidden md:flex items-center gap-3 flex-wrap">
          <input
            type="text"
            value={lookName}
            onChange={(e) => setLookName(e.target.value)}
            className="bg-secondary border border-theme rounded-lg px-3 py-1.5 text-xs text-primary focus:outline-none focus:border-accent-color w-40 transition-colors duration-300"
            placeholder="Название образа"
          />
          
          <button
            onClick={toggleTheme}
            className="relative w-9 h-9 rounded-full bg-secondary border border-theme hover:border-light transition-all duration-300 flex items-center justify-center overflow-hidden flex-shrink-0"
          >
            <div className="relative w-5 h-5">
              <svg className={`absolute inset-0 w-5 h-5 text-yellow-400 transition-all duration-500 ${theme === 'light' ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 rotate-90'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
              <svg className={`absolute inset-0 w-5 h-5 transition-all duration-500 ${theme === 'dark' ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-0 -rotate-90'}`} style={{ color: 'var(--accent-color)' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </div>
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary/50 rounded-lg border border-theme">
            <span className="text-[8px] text-muted uppercase tracking-wider font-medium">AI</span>
            <button
              onClick={() => {
                if (!isPro) {
                  alert('🔥 AI доступен только на тарифах PRO и PREMIUM!')
                  return
                }
                toggleAI()
              }}
              className={`relative w-10 h-5 rounded-full transition-all duration-300 flex-shrink-0 ${
                isPro && useAI ? 'bg-accent-color' : 'bg-muted/30'
              } ${!isPro ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-lg transition-all duration-300 ${
                  isPro && useAI ? 'left-[22px]' : 'left-0.5'
                }`}
              />
            </button>
            <span className="text-[8px] text-muted min-w-[24px]">
              {!isPro ? '🔒' : useAI ? 'Вкл' : 'Выкл'}
            </span>
          </div>

          <button 
            onClick={() => setShowZones(!showZones)}
            className="text-[10px] text-muted hover:text-primary transition-all duration-300 px-3 py-1.5 border border-theme hover:border-light rounded-lg hover:scale-105 flex items-center gap-1"
          >
            {showZones ? 'Скрыть зоны' : 'Показать зоны'}
          </button>
          
          <button 
            onClick={clearAll}
            className="text-[10px] text-muted hover:text-primary transition-all duration-300 px-3 py-1.5 border border-theme hover:border-light rounded-lg hover:scale-105 flex items-center gap-1"
          >
            Очистить
          </button>

          <button 
            onClick={saveLook}
            className="px-4 py-1.5 text-[#121212] text-[10px] font-medium rounded-lg hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-1"
            style={{ 
              background: 'var(--accent-color)',
              boxShadow: '0 4px 15px var(--accent-shadow)',
            }}
          >
            <IconCpu className="w-3 h-3" />
            Сохранить
          </button>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <div className="flex items-center gap-1 px-2 py-1 bg-secondary/50 rounded-lg border border-theme">
            <span className="text-[7px] text-muted uppercase tracking-wider font-medium">AI</span>
            <button
              onClick={() => {
                if (!isPro) {
                  alert('🔥 AI доступен только на тарифах PRO и PREMIUM!')
                  return
                }
                toggleAI()
              }}
              className={`relative w-8 h-4 rounded-full transition-all duration-300 flex-shrink-0 ${
                isPro && useAI ? 'bg-accent-color' : 'bg-muted/30'
              } ${!isPro ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div
                className={`absolute top-0.5 w-3 h-3 rounded-full bg-white shadow-lg transition-all duration-300 ${
                  isPro && useAI ? 'left-[18px]' : 'left-0.5'
                }`}
              />
            </button>
            <span className="text-[6px] text-muted min-w-[18px]">
              {!isPro ? '🔒' : useAI ? 'Вкл' : 'Выкл'}
            </span>
          </div>

          <button
            onClick={() => setShowMobilePanel(!showMobilePanel)}
            className="p-2 rounded-lg bg-secondary/50 border border-theme text-secondary hover:text-primary transition-colors"
          >
            {showMobilePanel ? <IconX className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
          </button>
          <button 
            onClick={saveLook}
            className="px-3 py-1.5 text-[#121212] text-[10px] font-medium rounded-lg shadow-lg flex items-center gap-1"
            style={{ 
              background: 'var(--accent-color)',
              boxShadow: '0 4px 15px var(--accent-shadow)',
            }}
          >
            <IconCpu className="w-3 h-3" />
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        
        <aside className="hidden md:block w-48 lg:w-56 bg-panel border-r border-theme p-4 overflow-y-auto flex-shrink-0 transition-colors duration-300">
          <h3 className="text-[10px] text-muted tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
            <IconCamera className="w-3 h-3" />
            Фото
          </h3>
          
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] text-secondary flex items-center gap-1">
                <IconUser className="w-3 h-3" />
                Ваше фото
              </p>
              {userPhoto && (
                <button
                  onClick={removeUserPhoto}
                  className="text-[8px] text-[#E17055] hover:text-[#c0392b] transition-colors"
                >
                  ✕ Удалить
                </button>
              )}
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleUserPhotoUpload}
              accept="image/*"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full aspect-video bg-secondary rounded-lg border border-theme hover:border-accent-color hover:bg-hover transition-all duration-200 flex flex-col items-center justify-center gap-2 overflow-hidden"
            >
              {userPhoto ? (
                <img src={userPhoto} alt="Ваше фото" className="w-full h-full object-cover" />
              ) : (
                <>
                  <IconCamera className="w-6 h-6 md:w-8 md:h-8 text-muted/30" />
                  <span className="text-[9px] md:text-[10px] text-muted text-center">Загрузить <br />своё фото</span>
                  {isProcessing && <span className="text-[8px] text-accent-color">🔄 Обработка...</span>}
                </>
              )}
            </button>
            {isPro && (
              <div className="mt-1 text-[8px] text-muted/40 text-center">
                AI: {useAI ? 'Вкл' : 'Выкл'}
              </div>
            )}
          </div>

          <p className="text-[10px] text-muted tracking-[0.2em] uppercase mb-3 flex items-center gap-2">
            <IconGrid className="w-3 h-3" />
            Добавить вещь
          </p>
          {CATEGORIES.map((cat, index) => (
            <div key={cat.id} className="mb-2">
              <input
                type="file"
                ref={(el) => {
                  if (el) clothingInputRefs.current[cat.zone] = el
                }}
                onChange={(e) => handleClothingInputChange(e, cat.zone)}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => clothingInputRefs.current[cat.zone]?.click()}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-all duration-200 flex items-center gap-3 border border-transparent hover:border-light ${
                  FREE_ZONES.includes(cat.zone) 
                    ? 'text-accent-color hover:text-accent-color' 
                    : 'text-secondary hover:text-primary'
                } hover:bg-hover`}
              >
                <span className="text-accent-color/60">{cat.icon}</span>
                + {cat.label} {FREE_ZONES.includes(cat.zone) && '✨'}
              </button>
            </div>
          ))}

          <div className="mt-4 pt-4 border-t border-theme">
            <p className="text-[8px] text-muted/50 text-center">
              {items.length} вещей в образе
            </p>
            <p className="text-[8px] text-muted/30 text-center mt-1">
              {plan === 'free' ? `Осталось ${5 - items.length} вещей` : '🚀 Безлимит'}
            </p>
          </div>
        </aside>

        {showMobilePanel && (
          <div className="absolute md:hidden bottom-0 left-0 right-0 z-50 bg-panel border-t border-theme rounded-t-2xl shadow-2xl max-h-[60vh] overflow-y-auto animate-slideUp">
            <div className="flex items-center justify-between p-4 border-b border-theme">
              <h3 className="text-xs font-medium text-primary">Гардероб</h3>
              <button
                onClick={() => setShowMobilePanel(false)}
                className="p-1 rounded-lg hover:bg-hover text-secondary"
              >
                <IconX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <p className="text-[10px] text-secondary mb-2 flex items-center gap-2">
                  <IconUser className="w-4 h-4" />
                  Ваше фото
                </p>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleUserPhotoUpload}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full aspect-video bg-secondary rounded-lg border border-theme hover:border-accent-color hover:bg-hover transition-all duration-200 flex flex-col items-center justify-center gap-2 overflow-hidden"
                >
                  {userPhoto ? (
                    <img src={userPhoto} alt="Ваше фото" className="w-full h-full object-cover" />
                  ) : (
                    <>
                      <IconCamera className="w-6 h-6 text-muted/30" />
                      <span className="text-[9px] text-muted text-center">Загрузить своё фото</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <p className="text-[10px] text-secondary mb-2">Добавить вещь</p>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map((cat) => (
                    <div key={cat.id}>
                      <input
                        type="file"
                        ref={(el) => {
                          if (el) clothingInputRefs.current[cat.zone] = el
                        }}
                        onChange={(e) => handleClothingInputChange(e, cat.zone)}
                        accept="image/*"
                        className="hidden"
                      />
                      <button
                        onClick={() => clothingInputRefs.current[cat.zone]?.click()}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-all duration-200 flex items-center gap-2 border border-transparent hover:border-light ${
                          FREE_ZONES.includes(cat.zone) 
                            ? 'text-accent-color hover:text-accent-color' 
                            : 'text-secondary hover:text-primary'
                        } hover:bg-hover`}
                      >
                        <span className="text-accent-color/60">{cat.icon}</span>
                        {cat.label}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t border-theme">
                <button 
                  onClick={() => setShowZones(!showZones)}
                  className="flex-1 text-[10px] text-muted hover:text-primary transition-all duration-300 px-3 py-1.5 border border-theme hover:border-light rounded-lg text-center"
                >
                  {showZones ? 'Скрыть зоны' : 'Показать зоны'}
                </button>
                <button 
                  onClick={clearAll}
                  className="flex-1 text-[10px] text-muted hover:text-primary transition-all duration-300 px-3 py-1.5 border border-theme hover:border-light rounded-lg text-center"
                >
                  Очистить
                </button>
              </div>

              <div className="text-[8px] text-muted/50 text-center">
                {items.length} вещей в образе · {plan === 'free' ? `Осталось ${5 - items.length} вещей` : '🚀 Безлимит'}
              </div>
            </div>
          </div>
        )}

        {/* ===== ХОЛСТ С ПОДДЕРЖКОЙ ТАЧА ===== */}
        <div 
          ref={canvasRef}
          className="flex-1 relative overflow-hidden bg-primary transition-colors duration-300 touch-none"
          onMouseMove={handleDragMove}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchMove={handleDragMove}
          onTouchEnd={handleDragEnd}
        >
          
          {showZones && (
            <div className="absolute inset-0 pointer-events-none z-10">
              {Object.entries(ZONES).map(([key, zone]) => (
                <div
                  key={key}
                  className={`absolute border border-dashed rounded-lg flex items-center justify-center text-[8px] md:text-[10px] tracking-widest transition-colors duration-300 ${
                    FREE_ZONES.includes(key) 
                      ? 'border-accent-color/20 text-accent-color/20' 
                      : 'border-theme text-muted/20'
                  }`}
                  style={getZoneStyle(zone)}
                >
                  {zone.label}
                  {FREE_ZONES.includes(key) && ' ✦'}
                </div>
              ))}
            </div>
          )}

          {userPhoto && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
              <img src={userPhoto} alt="Ваше фото" className="w-full h-full object-contain opacity-40" />
            </div>
          )}

          {items.map(item => {
            const isSelected = selectedItem === item.id
            const isDragging = draggingId === item.id
            const isFree = FREE_ZONES.includes(item.zone)
            
            return (
              <div
                key={item.id}
                data-item-id={item.id}
                className={`absolute select-none ${isDragging ? 'z-50' : 'z-30'}`}
                style={{
                  ...getItemStyle(item),
                  touchAction: 'none',
                  userSelect: 'none',
                  WebkitUserSelect: 'none',
                  cursor: isFree ? 'move' : 'grab',
                  zIndex: isSelected ? 100 : (isDragging ? 50 : 30),
                }}
                onMouseDown={(e) => {
                  const target = e.target as HTMLElement
                  if (target.closest('.control-button') || target.closest('.delete-button') || target.closest('.control-panel')) return
                  e.preventDefault()
                  handleDragStart(e, item.id)
                }}
                onTouchStart={(e) => {
                  const target = e.target as HTMLElement
                  if (target.closest('.control-button') || target.closest('.delete-button') || target.closest('.control-panel')) return
                  e.preventDefault()
                  handleDragStart(e, item.id)
                }}
                onClick={() => handleItemClick(item.id)}
              >
                <img 
                  src={item.image} 
                  alt={item.name}
                  draggable={false}
                  className="w-full h-full object-contain rounded-lg shadow-lg pointer-events-none transition-all duration-300"
                  style={{
                    border: isSelected ? '2px solid var(--accent-color)' : isFree ? '1px solid var(--accent-color)' : '1px solid var(--border-color)',
                    boxShadow: isSelected ? '0 0 30px var(--accent-shadow)' : isFree ? '0 0 20px var(--accent-shadow)' : 'none',
                    userSelect: 'none',
                    WebkitUserSelect: 'none',
                    pointerEvents: 'none',
                  }}
                />
                
                <button
                  className="delete-button absolute -top-3 -right-3 w-6 h-6 md:w-8 md:h-8 bg-[#E17055] text-white text-xs rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-xl z-50"
                  style={{ zIndex: 99999, pointerEvents: 'auto', border: '2px solid rgba(255,255,255,0.2)' }}
                  onClick={(e) => { e.stopPropagation(); e.preventDefault(); removeItem(item.id) }}
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => { e.preventDefault(); e.stopPropagation() }}
                >
                  ✕
                </button>

                {isSelected && (
                  <div 
                    className="control-panel absolute -bottom-14 md:-bottom-16 left-1/2 -translate-x-1/2 bg-secondary border border-theme px-2 py-1.5 md:px-3 md:py-2 rounded-xl flex gap-1 shadow-2xl whitespace-nowrap transition-colors duration-300 z-[99999]"
                    style={{ boxShadow: '0 8px 40px var(--shadow-color)' }}
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => { e.preventDefault(); e.stopPropagation() }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button 
                      className="control-button w-7 h-7 md:w-9 md:h-9 rounded-lg hover:bg-hover text-secondary hover:text-primary text-xs md:text-sm flex items-center justify-center transition-colors"
                      style={{ pointerEvents: 'auto', position: 'relative', zIndex: 99999 }}
                      onClick={(e) => { e.stopPropagation(); e.preventDefault(); changeScale(item.id, -0.1) }} 
                      onMouseDown={(e) => e.stopPropagation()}
                      onTouchStart={(e) => { e.preventDefault(); e.stopPropagation() }}
                    >
                      −
                    </button>
                    <span className="text-[9px] md:text-[10px] text-muted flex items-center px-1 min-w-[25px] md:min-w-[35px] text-center font-mono">
                      {Math.round(item.scale * 100)}%
                    </span>
                    <button 
                      className="control-button w-7 h-7 md:w-9 md:h-9 rounded-lg hover:bg-hover text-secondary hover:text-primary text-xs md:text-sm flex items-center justify-center transition-colors"
                      style={{ pointerEvents: 'auto', position: 'relative', zIndex: 99999 }}
                      onClick={(e) => { e.stopPropagation(); e.preventDefault(); changeScale(item.id, 0.1) }} 
                      onMouseDown={(e) => e.stopPropagation()}
                      onTouchStart={(e) => { e.preventDefault(); e.stopPropagation() }}
                    >
                      +
                    </button>
                    <button 
                      className="control-button w-7 h-7 md:w-9 md:h-9 rounded-lg hover:bg-hover text-secondary hover:text-primary text-xs md:text-sm flex items-center justify-center transition-colors"
                      style={{ pointerEvents: 'auto', position: 'relative', zIndex: 99999 }}
                      onClick={(e) => { e.stopPropagation(); e.preventDefault(); changeRotation(item.id, -15) }} 
                      onMouseDown={(e) => e.stopPropagation()}
                      onTouchStart={(e) => { e.preventDefault(); e.stopPropagation() }}
                    >
                      ↺
                    </button>
                    <button 
                      className="control-button w-7 h-7 md:w-9 md:h-9 rounded-lg hover:bg-hover text-secondary hover:text-primary text-xs md:text-sm flex items-center justify-center transition-colors"
                      style={{ pointerEvents: 'auto', position: 'relative', zIndex: 99999 }}
                      onClick={(e) => { e.stopPropagation(); e.preventDefault(); changeRotation(item.id, 15) }} 
                      onMouseDown={(e) => e.stopPropagation()}
                      onTouchStart={(e) => { e.preventDefault(); e.stopPropagation() }}
                    >
                      ↻
                    </button>
                    <button 
                      className="control-button w-7 h-7 md:w-9 md:h-9 rounded-lg hover:bg-hover text-secondary hover:text-primary text-xs md:text-sm flex items-center justify-center transition-colors"
                      style={{ pointerEvents: 'auto', position: 'relative', zIndex: 99999 }}
                      onClick={(e) => { e.stopPropagation(); e.preventDefault(); duplicateItem(item.id) }} 
                      onMouseDown={(e) => e.stopPropagation()}
                      onTouchStart={(e) => { e.preventDefault(); e.stopPropagation() }}
                    >
                      ⊞
                    </button>
                  </div>
                )}
              </div>
            )
          })}

          {!userPhoto && items.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
              <div className="text-center text-muted/20">
                <IconUser className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 text-muted/20" />
                <p className="text-xs md:text-sm text-muted/30">Загрузите своё фото</p>
                <p className="text-[10px] md:text-xs mt-1 md:mt-2 text-muted/20">Используйте панель слева</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {isProcessing && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[9999] animate-fadeIn p-4">
          <div className="bg-secondary rounded-2xl p-6 md:p-8 max-w-sm w-full text-center border border-theme shadow-2xl">
            <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-4 rounded-full bg-accent-color/20 flex items-center justify-center animate-pulse">
              <IconCpu className="w-7 h-7 md:w-8 md:h-8 text-accent-color" />
            </div>
            <h3 className="text-lg md:text-xl font-medium text-primary">Обработка AI</h3>
            <p className="text-secondary text-xs md:text-sm mt-2">Удаляем фон с твоих фото...</p>
            <div className="mt-4 w-full bg-theme rounded-full h-1.5 overflow-hidden">
              <div className="h-full bg-accent-color rounded-full animate-[progress_2s_ease-in-out_infinite]" style={{ width: '70%' }} />
            </div>
            <p className="text-muted text-[10px] md:text-xs mt-3">Это может занять несколько секунд</p>
          </div>
        </div>
      )}
    </div>
  )
}