const sliderFields = [
  { key: 'basePay',       label: 'Base Salary',   min: 0, max: 5000000, step: 10000 },
  { key: 'bonusPct',      label: 'Bonus %',        min: 0, max: 100,     step: 1 },
  { key: 'rsus',          label: 'Equity / RSUs',  min: 0, max: 2000000, step: 5000 },
  { key: 'joiningBonus',  label: 'Joining Bonus',  min: 0, max: 500000,  step: 5000 },
  { key: 'hikeEveryYear', label: 'Annual Hike %',  min: 0, max: 30,      step: 1 },
]

function OfferInput({ offer, onChange, accentColor, darkMode }) {
  function formatVal(key, val) {
    if (key === 'bonusPct' || key === 'hikeEveryYear') return `${val}%`
    return `₹${Number(val).toLocaleString('en-IN')}`
  }

  const card = darkMode ? 'bg-gray-900' : 'bg-white'
  const titleColor = darkMode ? 'text-white border-gray-700 bg-transparent' : 'text-gray-800 border-gray-200 bg-transparent'
  const labelColor = darkMode ? 'text-gray-400' : 'text-gray-500'
  const valColor = darkMode ? 'text-gray-200' : 'text-gray-700'

  return (
    <div className={`${card} rounded-2xl p-6 shadow-sm border-t-4 ${accentColor}`}>
      <input
        className={`w-full text-xl font-bold outline-none mb-5 border-b pb-2 ${titleColor}`}
        value={offer.company}
        onChange={(e) => onChange('company', e.target.value)}
        placeholder="Company Name"
      />
      {sliderFields.map((field) => (
        <div key={field.key} className="mb-5">
          <div className="flex justify-between items-center mb-1">
            <label className={`text-sm ${labelColor}`}>{field.label}</label>
            <span className={`text-sm font-semibold ${valColor}`}>
              {formatVal(field.key, offer[field.key])}
            </span>
          </div>
          <input
            type="range"
            min={field.min}
            max={field.max}
            step={field.step}
            value={offer[field.key]}
            onChange={(e) => onChange(field.key, Number(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none bg-gray-200 accent-current cursor-pointer"
          />
        </div>
      ))}
    </div>
  )
}

export default OfferInput