import { useState } from 'react'
import OfferInput from './components/OfferInput'
import CompBarChart from './components/BarChart'
import useOfferStore from './store/useOfferStore'
import useCompCalc from './hooks/useCompCalc'
import DonutChart from './components/DonutChart'
import ProjectionChart from './components/LineChart'
import { saveOffer } from './utils/api'
import TaxCard from './components/TaxCard'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

function App() {
  const { offerA, offerB, setOfferA, setOfferB, currency, switchCurrency } = useOfferStore()
  const { resultA, resultB, winner, gap } = useCompCalc()

  const [darkMode, setDarkMode] = useState(false)
  const [shareUrl, setShareUrl] = useState('')
  const [copying, setCopying] = useState(false)

  const sym = currency === 'INR' ? '₹' : '$'
  const hasData = resultA.total > 0 || resultB.total > 0

  async function handleShare() {
    setCopying(true)
    let result = await saveOffer(offerA, offerB)
    if (result) {
      let url = `${window.location.origin}/compare/${result.id}`
      setShareUrl(url)
      navigator.clipboard.writeText(url)
    }
    setCopying(false)
  }

  // export full page as pdf
async function handleExport() {
    let element = document.getElementById('main-content')
    let canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      windowWidth: 1200,
    })

    let imgData = canvas.toDataURL('image/png')
    let pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: [canvas.width / 2, canvas.height / 2]
    })

    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2)
    pdf.save('salary-comparison.pdf')
  }

  const bg = darkMode ? 'bg-gray-950' : 'bg-gray-50'
  const navbar = darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'
  const heading = darkMode ? 'text-white' : 'text-gray-900'
  const subtext = darkMode ? 'text-gray-400' : 'text-gray-400'
  const btnBorder = darkMode ? 'border-gray-700 text-gray-300 hover:bg-gray-800' : 'border-gray-200 text-gray-600 hover:bg-gray-50'

  return (
    <div className={`min-h-screen ${bg} transition-colors duration-300`}>

      {/* navbar */}
      <div className={`${navbar} border-b px-6 py-4 flex items-center justify-between`}>
        <div>
          <h1 className={`text-xl font-bold ${heading}`}>Salary Negotiation Simulator</h1>
          <p className={`text-xs mt-0.5 ${subtext}`}>compare offers before you decide</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`text-sm px-4 py-1.5 rounded-full border ${btnBorder} transition`}
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
          <button
            onClick={switchCurrency}
            className={`text-sm px-4 py-1.5 rounded-full border ${btnBorder} transition`}
          >
            {currency === 'INR' ? '🇺🇸 USD' : '🇮🇳 INR'}
          </button>
        </div>
      </div>

      {/* main content — id for pdf export */}
      <div className="max-w-5xl mx-auto px-4 py-8" id="main-content">

        {/* share + export buttons */}
        {hasData && (
          <div className="mb-6 flex items-center gap-3 flex-wrap">
            <button
              onClick={handleShare}
              className={`text-sm px-5 py-2 rounded-full font-medium transition ${darkMode ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-500 hover:bg-blue-600 text-white'}`}
            >
              {copying ? 'Saving...' : '🔗 Share this comparison'}
            </button>
            <button
              onClick={handleExport}
              className={`text-sm px-5 py-2 rounded-full font-medium transition ${darkMode ? 'bg-green-700 hover:bg-green-800 text-white' : 'bg-green-500 hover:bg-green-600 text-white'}`}
            >
              📄 Export PDF
            </button>
            {shareUrl && (
              <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                ✅ Link copied to clipboard!
              </p>
            )}
          </div>
        )}

        {/* winner strip */}
        {hasData && (
          <div className={`mb-6 rounded-xl px-5 py-4 flex items-center justify-between ${darkMode ? 'bg-green-950 border border-green-800' : 'bg-green-50 border border-green-200'}`}>
            <div>
              <p className={`text-xs uppercase tracking-wide font-medium ${darkMode ? 'text-green-400' : 'text-green-600'}`}>Better Offer</p>
              <p className={`text-lg font-bold mt-0.5 ${darkMode ? 'text-green-300' : 'text-green-800'}`}>
                🏆 {winner === 'A' ? offerA.company || 'Offer A' : offerB.company || 'Offer B'}
              </p>
            </div>
            <div className="text-right">
              <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'}`}>Difference</p>
              <p className={`text-lg font-bold ${darkMode ? 'text-green-300' : 'text-green-800'}`}>
                {sym}{gap.toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        )}

        {/* offer panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <OfferInput offer={offerA} onChange={setOfferA} accentColor="border-blue-500" darkMode={darkMode} />
          <OfferInput offer={offerB} onChange={setOfferB} accentColor="border-purple-500" darkMode={darkMode} />
        </div>

        {/* total comp cards */}
        {hasData && (
          <div className="grid grid-cols-2 gap-6 mt-6">
            <div className={`rounded-xl p-5 ${winner === 'A' ? 'bg-blue-500' : darkMode ? 'bg-gray-800' : 'bg-blue-50'}`}>
              <p className={`text-sm ${winner === 'A' ? 'text-blue-100' : darkMode ? 'text-blue-400' : 'text-blue-500'}`}>
                {offerA.company || 'Offer A'}
              </p>
              <p className={`text-3xl font-bold mt-1 ${winner === 'A' ? 'text-white' : darkMode ? 'text-white' : 'text-blue-800'}`}>
                {sym}{resultA.total.toLocaleString('en-IN')}
              </p>
              <p className={`text-xs mt-1 ${winner === 'A' ? 'text-blue-200' : darkMode ? 'text-gray-400' : 'text-blue-400'}`}>
                total year 1 comp
              </p>
            </div>
            <div className={`rounded-xl p-5 ${winner === 'B' ? 'bg-purple-500' : darkMode ? 'bg-gray-800' : 'bg-purple-50'}`}>
              <p className={`text-sm ${winner === 'B' ? 'text-purple-100' : darkMode ? 'text-purple-400' : 'text-purple-500'}`}>
                {offerB.company || 'Offer B'}
              </p>
              <p className={`text-3xl font-bold mt-1 ${winner === 'B' ? 'text-white' : darkMode ? 'text-white' : 'text-purple-800'}`}>
                {sym}{resultB.total.toLocaleString('en-IN')}
              </p>
              <p className={`text-xs mt-1 ${winner === 'B' ? 'text-purple-200' : darkMode ? 'text-gray-400' : 'text-purple-400'}`}>
                total year 1 comp
              </p>
            </div>
          </div>
        )}

        {/* charts */}
        {hasData && <CompBarChart darkMode={darkMode} />}
        {hasData && <DonutChart darkMode={darkMode} />}
        {hasData && <ProjectionChart darkMode={darkMode} />}
        {hasData && <TaxCard darkMode={darkMode} />}

      </div>
    </div>
  )
}

export default App