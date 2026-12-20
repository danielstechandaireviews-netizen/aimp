/**
 * Country → currency, for showing visitors an estimated local price next to USD prices.
 * Countries not listed simply see the USD price.
 */
const euro = ["AT", "BE", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES"];
const westAfricanCfa = ["BJ", "BF", "CI", "GW", "ML", "NE", "SN", "TG"];
const centralAfricanCfa = ["CM", "CF", "TD", "CG", "GQ", "GA"];

const currencyByCountry: Record<string, string> = {
  ...Object.fromEntries(euro.map((c) => [c, "EUR"])),
  ...Object.fromEntries(westAfricanCfa.map((c) => [c, "XOF"])),
  ...Object.fromEntries(centralAfricanCfa.map((c) => [c, "XAF"])),
  US: "USD", PR: "USD", EC: "USD", SV: "USD", PA: "USD", ZW: "USD", LR: "USD",
  NG: "NGN", GH: "GHS", KE: "KES", ZA: "ZAR", UG: "UGX", TZ: "TZS", RW: "RWF", ZM: "ZMW", MW: "MWK",
  EG: "EGP", MA: "MAD", ET: "ETB", SL: "SLE", GM: "GMD", BW: "BWP", NA: "NAD", MU: "MUR",
  GB: "GBP", CA: "CAD", AU: "AUD", NZ: "NZD", CH: "CHF", SE: "SEK", NO: "NOK", DK: "DKK",
  PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON", TR: "TRY", IL: "ILS",
  AE: "AED", SA: "SAR", QA: "QAR", KW: "KWD", BH: "BHD", OM: "OMR",
  IN: "INR", PK: "PKR", BD: "BDT", LK: "LKR", NP: "NPR", PH: "PHP", ID: "IDR", MY: "MYR", SG: "SGD",
  TH: "THB", VN: "VND", JP: "JPY", CN: "CNY", KR: "KRW", HK: "HKD", TW: "TWD",
  BR: "BRL", MX: "MXN", AR: "ARS", CO: "COP", CL: "CLP", PE: "PEN", JM: "JMD", TT: "TTD", BB: "BBD",
};

export function currencyForCountry(country: string | null | undefined) {
  return country ? currencyByCountry[country.toUpperCase()] ?? null : null;
}
