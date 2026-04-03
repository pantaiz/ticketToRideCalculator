import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export function AppLayout({ children }: Props) {
  return (
    <div className="app-layout">
      <header className="app-header">
        <h1 className="app-title">Билет на поезд: Европа</h1>
        <p className="app-subtitle">Калькулятор итоговых очков</p>
      </header>
      <main className="app-main">{children}</main>
    </div>
  )
}
