/// <reference types="vite-plugin-pwa/client" />
import { useRegisterSW } from 'virtual:pwa-register/react'

export function PWAUpdateToast() {
  const { needRefresh, updateServiceWorker } = useRegisterSW({
    onNeedRefresh() {},
    onOfflineReady() { console.log('App ready for offline use.') }
  })

  const [refreshNeeded] = needRefresh

  if (!refreshNeeded) return null

  return (
    <div style={{
      position: 'fixed', bottom: '1rem', right: '1rem', zIndex: 9999,
      background: '#1e293b', color: 'white', padding: '1rem 1.5rem',
      borderRadius: '0.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
      display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.9rem'
    }}>
      <span>New version ready.</span>
      <button onClick={() => updateServiceWorker(true)} style={{
        background: '#4A5446', color: 'white', border: 'none',
        padding: '0.4rem 1rem', borderRadius: '0.3rem', cursor: 'pointer'
      }}>Refresh</button>
      <button onClick={() => { needRefresh[1](false) }} style={{
        background: 'transparent', color: '#94a3b8', border: 'none', cursor: 'pointer'
      }}>Later</button>
    </div>
  )
}
