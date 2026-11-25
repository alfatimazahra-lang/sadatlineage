import { PWAUpdateToast } from './components/PWAUpdateToast'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <h1 className="text-2xl font-bold text-gray-900">Sadat Lineage</h1>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center text-gray-600">
          <p className="text-lg">App loaded successfully. PWA + Supabase ready.</p>
          <p className="text-sm mt-2">Replace this with your Tree/Register UI.</p>
        </div>
      </main>
      <PWAUpdateToast />
    </div>
  )
}
export default App
