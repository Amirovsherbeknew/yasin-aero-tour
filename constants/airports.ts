export interface Airport {
  city: string;
  iata: string;
  country: string;
}

export const AIRPORTS: Airport[] = [
  // Uzbekistan
  { city: "Toshkent", iata: "TAS", country: "Uzbekistan" },
  { city: "Samarqand", iata: "SKD", country: "Uzbekistan" },
  { city: "Buxoro", iata: "BHK", country: "Uzbekistan" },
  { city: "Namangan", iata: "NMA", country: "Uzbekistan" },
  { city: "Farg'ona", iata: "FEG", country: "Uzbekistan" },
  { city: "Nukus", iata: "NCU", country: "Uzbekistan" },
  { city: "Urganch", iata: "UGC", country: "Uzbekistan" },
  { city: "Termiz", iata: "TMJ", country: "Uzbekistan" },
  { city: "Qarshi", iata: "KSQ", country: "Uzbekistan" },
  { city: "Navoiy", iata: "NVI", country: "Uzbekistan" },

  // BAA (UAE)
  { city: "Dubai", iata: "DXB", country: "BAA" },
  { city: "Abu Dabi", iata: "AUH", country: "BAA" },
  { city: "Sharjah", iata: "SHJ", country: "BAA" },

  // Turkiya
  { city: "Istanbul", iata: "IST", country: "Turkiya" },
  { city: "Antalya", iata: "AYT", country: "Turkiya" },
  { city: "Ankara", iata: "ESB", country: "Turkiya" },
  { city: "Izmir", iata: "ADB", country: "Turkiya" },
  { city: "Bodrum", iata: "BJV", country: "Turkiya" },

  // Misr (Egypt)
  { city: "Sharm El-Sheyx", iata: "SSH", country: "Misr" },
  { city: "Hurghada", iata: "HRG", country: "Misr" },
  { city: "Qohira", iata: "CAI", country: "Misr" },

  // Rossiya
  { city: "Moskva (Sheremetyevo)", iata: "SVO", country: "Rossiya" },
  { city: "Moskva (Domodedovo)", iata: "DME", country: "Rossiya" },
  { city: "Sankt-Peterburg", iata: "LED", country: "Rossiya" },
  { city: "Kazan", iata: "KZN", country: "Rossiya" },
  { city: "Novosibirsk", iata: "OVB", country: "Rossiya" },

  // Saudiya Arabistoni
  { city: "Jidda", iata: "JED", country: "Saudiya Arabistoni" },
  { city: "Riyadh", iata: "RUH", country: "Saudiya Arabistoni" },
  { city: "Madina", iata: "MED", country: "Saudiya Arabistoni" },

  // Tailand
  { city: "Bangkok", iata: "BKK", country: "Tailand" },
  { city: "Phuket", iata: "HKT", country: "Tailand" },

  // Malayziya
  { city: "Kuala Lumpur", iata: "KUL", country: "Malayziya" },

  // Janubiy Koreya
  { city: "Seul (Incheon)", iata: "ICN", country: "Janubiy Koreya" },

  // Xitoy
  { city: "Pekin", iata: "PEK", country: "Xitoy" },
  { city: "Guangzhou", iata: "CAN", country: "Xitoy" },
  { city: "Urumqi", iata: "URC", country: "Xitoy" },
  { city: "Shanxay", iata: "PVG", country: "Xitoy" },

  // Hindiston
  { city: "Dehli", iata: "DEL", country: "Hindiston" },
  { city: "Mumbai", iata: "BOM", country: "Hindiston" },

  // Gruziya
  { city: "Tbilisi", iata: "TBS", country: "Gruziya" },
  { city: "Batumi", iata: "BUS", country: "Gruziya" },

  // Qozog'iston
  { city: "Olmaota", iata: "ALA", country: "Qozog'iston" },
  { city: "Ostona", iata: "NQZ", country: "Qozog'iston" },

  // Qirg'iziston
  { city: "Bishkek", iata: "FRU", country: "Qirg'iziston" },

  // Tojikiston
  { city: "Dushanbe", iata: "DYU", country: "Tojikiston" },

  // Ozarbayjon
  { city: "Boku", iata: "GYD", country: "Ozarbayjon" },

  // Yevropa
  { city: "London", iata: "LHR", country: "Buyuk Britaniya" },
  { city: "Parij", iata: "CDG", country: "Fransiya" },
  { city: "Frankfurt", iata: "FRA", country: "Germaniya" },
  { city: "Rim", iata: "FCO", country: "Italiya" },
  { city: "Milan", iata: "MXP", country: "Italiya" },
  { city: "Barselona", iata: "BCN", country: "Ispaniya" },

  // Boshqa mashhur yo'nalishlar
  { city: "Maldiv (Male)", iata: "MLE", country: "Maldiv orollari" },
  { city: "Singapur", iata: "SIN", country: "Singapur" },
  { city: "Tokio", iata: "NRT", country: "Yaponiya" },
  { city: "Doha", iata: "DOH", country: "Qatar" },
];
