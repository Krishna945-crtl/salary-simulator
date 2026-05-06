import useCompCalc from '../hooks/useCompCalc'
import useOfferStore from '../store/useOfferStore'

// indian tax slabs 2024 — new regime
function calcTax(income) {
  if (income <= 300000) return 0

  let tax = 0

  // new regime slabs
  const slabs = [
    { min: 300001,  max: 600000,  rate: 0.05 },
    { min: 600001,  max: 900000,  rate: 0.10 },
    { min: 900001,  max: 1200000, rate: 0.15 },
    { min: 1200001, max: 1500000, rate: 0.20 },
    { min: 1500001, max: Infinity, rate: 0.30 },
  ]

  for (let slab of slabs) {
    if (income > slab.min) {
      let taxable = Math.min(income, slab.max) - slab.min + 1
      tax += taxable * slab.rate
    }
  }

  // 4% cess on tax
  tax = tax + tax * 0.04

  return Math.round(tax)
}

function TaxCard({ darkMode }) {
  const { resultA, resultB } = useCompCalc()
  const { offerA, offerB } = useOfferStore()

  // calc tax for both offers
  const taxA = calcTax(resultA.total)
  const taxB = calcTax(resultB.total)

  // monthly in hand after tax
  const inHandA = Math.round((resultA.total - taxA) / 12)
  const inHandB = Math.round((resultB.total - taxB) / 12)

  const cardBg = darkMode ? 'bg-gray-900' : 'bg-white'
  const titleColor = darkMode ? 'text-gray-200' : 'text-gray-700'
  const subColor = darkMode ? 'text-gray-500' : 'text-gray-400'
  const labelColor = darkMode ? 'text-gray-400' : 'text-gray-500'
  const valColor = darkMode ? 'text-white' : 'text-gray-800'
  const divider = darkMode ? 'border-gray-800' : 'border-gray-100'

  function TaxRow({ label, valueA, valueB }) {
    return (
      <div className={`flex justify-between items-center py-3 border-b ${divider}`}>
        <p className={`text-sm ${labelColor}`}>{label}</p>
        <div className="flex gap-8">
          <p className={`text-sm font-semibold text-blue-500`}>
            ₹{valueA.toLocaleString('en-IN')}
          </p>
          <p className={`text-sm font-semibold text-purple-500`}>
            ₹{valueB.toLocaleString('en-IN')}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`${cardBg} rounded-2xl p-6 shadow-sm mt-6`}>
      <p className={`text-base font-semibold mb-1 ${titleColor}`}>
        Tax Estimate
      </p>
      <p className={`text-xs mb-5 ${subColor}`}>
        new regime — includes 4% cess, rough estimate only
      </p>

      {/* offer name headers */}
      <div className={`flex justify-between items-center pb-2 border-b ${divider}`}>
        <p className={`text-xs ${subColor}`}>Component</p>
        <div className="flex gap-8">
          <p className="text-xs font-medium text-blue-500">{offerA.company || 'Offer A'}</p>
          <p className="text-xs font-medium text-purple-500">{offerB.company || 'Offer B'}</p>
        </div>
      </div>

      <TaxRow label="Total CTC" valueA={resultA.total} valueB={resultB.total} />
      <TaxRow label="Est. Tax (new regime)" valueA={taxA} valueB={taxB} />
      <TaxRow label="In-hand per year" valueA={resultA.total - taxA} valueB={resultB.total - taxB} />

      {/* monthly highlight */}
      <div className="grid grid-cols-2 gap-4 mt-5">
        <div className={`rounded-xl p-4 ${darkMode ? 'bg-blue-950' : 'bg-blue-50'}`}>
          <p className={`text-xs mb-1 ${darkMode ? 'text-blue-400' : 'text-blue-500'}`}>
            {offerA.company || 'Offer A'} — monthly
          </p>
          <p className={`text-2xl font-bold ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>
            ₹{inHandA.toLocaleString('en-IN')}
          </p>
          <p className={`text-xs mt-0.5 ${darkMode ? 'text-blue-500' : 'text-blue-400'}`}>
            approx in-hand
          </p>
        </div>
        <div className={`rounded-xl p-4 ${darkMode ? 'bg-purple-950' : 'bg-purple-50'}`}>
          <p className={`text-xs mb-1 ${darkMode ? 'text-purple-400' : 'text-purple-500'}`}>
            {offerB.company || 'Offer B'} — monthly
          </p>
          <p className={`text-2xl font-bold ${darkMode ? 'text-purple-300' : 'text-purple-700'}`}>
            ₹{inHandB.toLocaleString('en-IN')}
          </p>
          <p className={`text-xs mt-0.5 ${darkMode ? 'text-purple-500' : 'text-purple-400'}`}>
            approx in-hand
          </p>
        </div>
      </div>
    </div>
  )
}

export default TaxCard