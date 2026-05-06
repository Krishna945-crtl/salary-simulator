import { create } from 'zustand'

// default values for a fresh offer
const emptyOffer = {
  company: '',
  basePay: 0,
  bonusPct: 0,
  rsus: 0,
  joiningBonus: 0,
  hikeEveryYear: 5,
}

const useOfferStore = create((set) => ({
  offerA: { ...emptyOffer, company: 'Offer A' },
  offerB: { ...emptyOffer, company: 'Offer B' },
  currency: 'INR',

  // update individual fields
  setOfferA: (field, val) =>
    set((s) => ({ offerA: { ...s.offerA, [field]: val } })),

  setOfferB: (field, val) =>
    set((s) => ({ offerB: { ...s.offerB, [field]: val } })),

  // TODO: maybe add more currencies later
  switchCurrency: () =>
    set((s) => ({ currency: s.currency === 'INR' ? 'USD' : 'INR' })),
}))

export default useOfferStore