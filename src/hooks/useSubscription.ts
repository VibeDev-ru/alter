import { useState, useEffect } from 'react'

type Plan = 'free' | 'pro' | 'premium'

export function useSubscription() {
  const [plan, setPlan] = useState<Plan>('free')
  const [looksCreated, setLooksCreated] = useState(0)
  const [useAI, setUseAI] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('alter_subscription')
    if (saved) {
      try {
        const data = JSON.parse(saved)
        setPlan(data.plan || 'free')
        setLooksCreated(data.looksCreated || 0)
        setUseAI(data.useAI !== undefined ? data.useAI : true)
      } catch (e) {}
    }
  }, [])

  const activatePro = () => {
    setPlan('pro')
    localStorage.setItem('alter_subscription', JSON.stringify({ 
      plan: 'pro', 
      looksCreated, 
      useAI 
    }))
  }

  const activatePremium = () => {
    setPlan('premium')
    localStorage.setItem('alter_subscription', JSON.stringify({ 
      plan: 'premium', 
      looksCreated, 
      useAI 
    }))
  }

  const incrementLooks = () => {
    const newCount = looksCreated + 1
    setLooksCreated(newCount)
    localStorage.setItem('alter_subscription', JSON.stringify({ 
      plan, 
      looksCreated: newCount,
      useAI 
    }))
  }

  const toggleAI = (value?: boolean) => {
    const newValue = value !== undefined ? value : !useAI
    setUseAI(newValue)
    localStorage.setItem('alter_subscription', JSON.stringify({ 
      plan, 
      looksCreated,
      useAI: newValue 
    }))
  }

  // 🔥 ЭТИ ФУНКЦИИ БЫЛИ ПОТЕРЯНЫ
  const canCreateLook = (): boolean => {
    if (plan === 'free') return looksCreated < 3
    return true
  }

  const canAddItem = (currentItems: number): boolean => {
    if (plan === 'free') return currentItems < 5
    return true
  }

  const getRemainingLooks = (): number => {
    if (plan === 'free') return Math.max(0, 3 - looksCreated)
    return Infinity
  }

  const getRemainingItems = (currentItems: number): number => {
    if (plan === 'free') return Math.max(0, 5 - currentItems)
    return Infinity
  }

  return {
    plan,
    looksCreated,
    useAI,
    isPro: plan === 'pro' || plan === 'premium',
    activatePro,
    activatePremium,
    incrementLooks,
    toggleAI,
    canCreateLook,      // 🔥 ДОБАВЛЯЕМ
    canAddItem,         // 🔥 ДОБАВЛЯЕМ
    getRemainingLooks,  // 🔥 ДОБАВЛЯЕМ
    getRemainingItems,  // 🔥 ДОБАВЛЯЕМ
  }
}