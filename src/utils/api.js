const BASE = 'http://localhost:3001'

// save current comparison and get shareable id back
async function saveOffer(offerA, offerB) {
  try {
    let res = await fetch(`${BASE}/save`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ offerA, offerB }),
    })
    let data = await res.json()
    return data
  } catch (err) {
    console.log('save failed:', err)
    return null
  }
}

// fetch a saved offer by id
async function getOffer(id) {
  try {
    let res = await fetch(`${BASE}/offer/${id}`)
    let data = await res.json()
    return data
  } catch (err) {
    console.log('fetch failed:', err)
    return null
  }
}

export { saveOffer, getOffer }