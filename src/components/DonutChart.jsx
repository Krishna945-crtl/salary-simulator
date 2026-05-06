import {
  PieChart, Pie, Cell,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import useCompCalc from '../hooks/useCompCalc'
import useOfferStore from '../store/useOfferStore'

// picked these colors myself, felt balanced
const COLORS = ['#3b82f6', '#a855f7', '#10b981', '#f59e0b']

function DonutChart({ darkMode }) {
  const { resultA, resultB, currency } = useCompCalc()
  const { offerA, offerB } = useOfferStore()

  const sym = currency === 'INR' ? '₹' : '$'

  // dont include zero value slices, looks weird in chart
  function getSlices(result) {
    let all = [
      { name: 'Base',    value: result.base    },
      { name: 'Bonus',   value: result.bonus   },
      { name: 'RSUs',    value: result.rsus    },
      { name: 'Joining', value: result.joining },
    ]
    return all.filter(s => s.value > 0)
  }

  const slicesA = getSlices(resultA)
  const slicesB = getSlices(resultB)

  // custom tooltip — default one looked ugly
  function MyTooltip({ active, payload }) {
    if (!active || !payload || !payload.length) return null
    let item = payload[0]
    return (
      <div className="bg-white shadow-md border border-gray-100 rounded-xl px-4 py-2 text-sm">
        <p className="font-medium text-gray-500 mb-1">{item.name}</p>
        <p style={{ color: item.payload.fill }}>
          {sym}{item.value.toLocaleString('en-IN')}
        </p>
      </div>
    )
  }

  // wrote this as separate component to avoid repeating same code twice
  function OneDonut({ slices, label }) {
    if (!slices.length) {
      return (
        <div className="flex items-center justify-center h-44">
          <p className={`text-sm ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>
            drag sliders to see split
          </p>
        </div>
      )
    }

    return (
      <div>
        <p className={`text-sm font-medium text-center mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          {label}
        </p>
        <ResponsiveContainer width="100%" height={210}>
          <PieChart>
            <Pie
              data={slices}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={78}
              paddingAngle={3}
              dataKey="value"
              animationDuration={650}
            >
              {slices.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<MyTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 11 }}
              formatter={val => (
                <span style={{ color: darkMode ? '#999' : '#666' }}>{val}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-2xl p-6 shadow-sm mt-6`}>
      <p className={`text-base font-semibold mb-1 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
        Comp Split
      </p>
      <p className={`text-xs mb-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
        how each offer is distributed across components
      </p>

      {/* two donuts side by side */}
      <div className="grid grid-cols-2 gap-2">
        <OneDonut slices={slicesA} label={offerA.company || 'Offer A'} />
        <OneDonut slices={slicesB} label={offerB.company || 'Offer B'} />
      </div>
    </div>
  )
}

export default DonutChart