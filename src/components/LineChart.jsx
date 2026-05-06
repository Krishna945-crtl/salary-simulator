import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts'
import useCompCalc from '../hooks/useCompCalc'
import useOfferStore from '../store/useOfferStore'

function ProjectionChart({ darkMode }) {
  const { resultA, resultB, currency } = useCompCalc()
  const { offerA, offerB } = useOfferStore()

  const sym = currency === 'INR' ? '₹' : '$'
  const nameA = offerA.company || 'Offer A'
  const nameB = offerB.company || 'Offer B'

  // merge both projections into one dataset for recharts
  let chartData = resultA.yrGrowth.map((item, i) => ({
    year: item.year,
    [nameA]: item.amount,
    [nameB]: resultB.yrGrowth[i]?.amount || 0,
  }))

  function MyTooltip({ active, payload, label }) {
    if (!active || !payload || !payload.length) return null
    return (
      <div className="bg-white border border-gray-100 shadow-md rounded-xl px-4 py-3 text-sm">
        <p className="font-semibold text-gray-500 mb-2">{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color }} className="mb-0.5">
            {p.name}: {sym}{p.value.toLocaleString('en-IN')}
          </p>
        ))}
      </div>
    )
  }

  function formatY(val) {
    if (val === 0) return '0'
    return `${sym}${(val / 100000).toFixed(0)}L`
  }

  const tickColor = darkMode ? '#666' : '#aaa'

  return (
    <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-2xl p-6 shadow-sm mt-6`}>
      <p className={`text-base font-semibold mb-1 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
        5 Year Projection
      </p>
      <p className={`text-xs mb-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
        how your comp grows over 5 years with annual hike
      </p>
      <ResponsiveContainer width="100%" height={270}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1f2937' : '#f3f3f3'} />
          <XAxis dataKey="year" tick={{ fontSize: 12, fill: tickColor }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={formatY} tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
          <Tooltip content={<MyTooltip />} />
          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
          <Line
            type="monotone"
            dataKey={nameA}
            stroke="#3b82f6"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#3b82f6' }}
            activeDot={{ r: 6 }}
            animationDuration={700}
          />
          <Line
            type="monotone"
            dataKey={nameB}
            stroke="#a855f7"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#a855f7' }}
            activeDot={{ r: 6 }}
            animationDuration={700}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ProjectionChart