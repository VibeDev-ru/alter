import { useState } from 'react'
import { removeBackground } from '@imgly/background-removal'

// Функция сжатия изображения
const compressImage = async (file: File, maxSize: number = 1024): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        
        let width = img.width
        let height = img.height
        const ratio = Math.min(maxSize / width, maxSize / height)
        
        if (ratio < 1) {
          width = width * ratio
          height = height * ratio
        }
        
        canvas.width = width
        canvas.height = height
        
        ctx?.drawImage(img, 0, 0, width, height)
        
        canvas.toBlob((blob) => {
          if (blob) {
            resolve(blob)
          } else {
            reject(new Error('Не удалось сжать изображение'))
          }
        }, 'image/jpeg', 0.85)
      }
      img.onerror = () => reject(new Error('Не удалось загрузить изображение'))
      img.src = e.target?.result as string
    }
    reader.onerror = () => reject(new Error('Не удалось прочитать файл'))
    reader.readAsDataURL(file)
  })
}

export function useRemoveBackground() {
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const removeBg = async (file: File): Promise<string | null> => {
    setIsProcessing(true)
    setError(null)

    try {
      console.log('🔄 Начинаем удаление фона...')
      
      // Сжатие изображения
      const compressedBlob = await compressImage(file, 1024)
      
      // 🔥 УДАЛЕНИЕ ФОНА — БЕЗ ПАРАМЕТРА progress
      const resultBlob = await removeBackground(compressedBlob, {
        model: 'isnet_quint8',
        device: 'gpu',
      })
      
      const url = URL.createObjectURL(resultBlob)
      
      console.log('✅ Фон удалён!')
      setIsProcessing(false)
      return url
    } catch (err) {
      console.error('❌ Ошибка удаления фона:', err)
      setError('Не удалось удалить фон. Попробуй другое фото.')
      setIsProcessing(false)
      return null
    }
  }

  return { removeBg, isProcessing, error }
}