import useOfferStore from '../store/useOfferStore'

// rough conversion, good enough for comparison
const INR_TO_USD = 83

function calcTotalComp(offer, currency) {
  let base = Number(offer.basePay)
  let bonus = (base * Number(offer.bonusPct)) / 100
  let rsus = Number(offer.rsus)
  let joining = Number(offer.joiningBonus)

  // total ctc for year 1
  let totalCtc = base + bonus + rsus + joining

  // convert if needed
  function toDisplay(amt) {
    if (currency === 'USD') return Math.round(amt / INR_TO_USD)
    return Math.round(amt)
  }

  // build 5 year growth data
  // base grows every year by hike%, rest stays same
  let yrGrowth = []
  for (let i = 0; i < 5; i++) {
    let grownBase = base * Math.pow(1 + Number(offer.hikeEveryYear) / 100, i)
    yrGrowth.push({
      year: 'Yr ' + (i + 1),
      amount: toDisplay(grownBase + bonus + rsus),
    })
  }

  return {
    base: toDisplay(base),
    bonus: toDisplay(bonus),
    rsus: toDisplay(rsus),
    joining: toDisplay(joining),
    total: toDisplay(totalCtc),
    breakdown: [
      { name: 'Base', value: toDisplay(base) },
      { name: 'Bonus', value: toDisplay(bonus) },
      { name: 'RSUs', value: toDisplay(rsus) },
      { name: 'Joining', value: toDisplay(joining) },
    ],
    yrGrowth,
  }
}

function useCompCalc() {
  const { offerA, offerB, currency } = useOfferStore()

  const resultA = calcTotalComp(offerA, currency)
  const resultB = calcTotalComp(offerB, currency)

  // figure out which is better
  let winner = resultA.total >= resultB.total ? 'A' : 'B'
  let gap = Math.abs(resultA.total - resultB.total)

  return { resultA, resultB, winner, gap, currency }
}

export default useCompCalc