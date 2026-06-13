export const BUSINESS = {
  name: 'Springfield Heating & Air',
  shortName: 'Springfield H&A',
  tagline: 'Comfort, dialed in.',
  city: 'Springfield, OH',
  phoneDisplay: '(937) 230-1316',
  phoneRaw: '+19372301316',
  smsRaw: '+19372301316',
  address: '18 E 12th Ave, Columbus, OH 43201',
  rating: 4.3,
  reviews: 122,
}

export const callHref = `tel:${BUSINESS.phoneRaw}`
export const smsHref = `sms:${BUSINESS.smsRaw}`
