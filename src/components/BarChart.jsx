import {
  BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
  ResponsiveContainer
} from 'recharts'
import useCompCalc from '../hooks/useCompCalc'
import useOfferStore from '../store/useOfferStore'

function CompBarChart({ darkMode }) {
  const { resultA, resultB, currency } = useCompCalc()
  const { offerA, offerB } = useOfferStore()

  const sym = currency === 'INR' ? '₹' : '$'
  const nameA = offerA.company || 'Offer A'
  const nameB = offerB.company || 'Offer B'

  const chartData = [
    { label: 'Base',    [nameA]: resultA.base,    [nameB]: resultB.base    },
    { label: 'Bonus',   [nameA]: resultA.bonus,   [nameB]: resultB.bonus   },
    { label: 'RSUs',    [nameA]: resultA.rsus,    [nameB]: resultB.rsus    },
    { label: 'Joining', [nameA]: resultA.joining, [nameB]: resultB.joining },
  ]

  function MyTooltip({ active, payload, label }) {
    if (!active || !payload || payload.length === 0) return null
    return (
      <div className="bg-white border border-gray-100 shadow-md rounded-xl px-4 py-3 text-sm">
        <p className="font-semibold text-gray-600 mb-2">{label}</p>
        {payload.map((item) => (
          <p key={item.name} style={{ color: item.color }} className="mb-0.5">
            {item.name}: {sym}{item.value.toLocaleString('en-IN')}
          </p>
        ))}
      </div>
    )
  }

  function formatYAxis(val) {
    if (val === 0) return '0'
    return `${sym}${(val / 100000).toFixed(0)}L`
  }

  const cardBg = darkMode ? 'bg-gray-900' : 'bg-white'
  const titleColor = darkMode ? 'text-gray-200' : 'text-gray-700'
  const subColor = darkMode ? 'text-gray-500' : 'text-gray-400'
  const tickColor = darkMode ? '#888' : '#aaa'

  return (
    <div className={`${cardBg} rounded-2xl p-6 shadow-sm mt-6`}>
      <p className={`text-base font-semibold mb-1 ${titleColor}`}>Comp Breakdown</p>
      <p className={`text-xs mb-5 ${subColor}`}>base, bonus, rsus and joining — side by side</p>
      <ResponsiveContainer width="100%" height={270}>
        <BarChart data={chartData} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f3f3" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 12, fill: tickColor }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={formatYAxis} tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
          <Tooltip content={<MyTooltip />} cursor={{ fill: '#f9f9f9' }} />
          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
          <Bar dataKey={nameA} fill="#3b82f6" radius={[5, 5, 0, 0]} animationDuration={700} />
          <Bar dataKey={nameB} fill="#a855f7" radius={[5, 5, 0, 0]} animationDuration={700} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CompBarChart