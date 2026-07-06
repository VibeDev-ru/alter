import { Component, ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#121212] text-white flex items-center justify-center p-8">
          <div className="text-center max-w-md">
            <h1 className="text-3xl font-light text-[#81D8D0] mb-4">⚠️ Что-то пошло не так</h1>
            <p className="text-white/40 text-sm mb-6">
              Произошла ошибка при загрузке страницы. Попробуй обновить страницу или вернуться на главную.
            </p>
            <div className="bg-[#1A1A1A] p-3 rounded-lg text-xs text-white/30 font-mono text-left overflow-auto max-h-32">
              {this.state.error?.message || 'Неизвестная ошибка'}
            </div>
            <button 
              onClick={() => window.location.href = '/'}
              className="mt-6 px-6 py-2 bg-[#81D8D0] text-[#121212] rounded-lg hover:bg-[#6DCAC2] transition-colors"
            >
              На главную
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}