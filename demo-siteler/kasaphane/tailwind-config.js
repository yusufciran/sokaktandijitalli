// Kasaphane Bursa - Ortak Tailwind Konfigürasyonu
// Bu dosya, Tailwind CDN script'inden HEMEN SONRA her sayfada çağrılmalıdır.
tailwind.config = {
    theme: {
        extend: {
            colors: {
                kh: {
                    cream: '#F5EFE2',      // Kasap kağıdı tonu (zemin)
                    paper: '#ECE2CE',      // Kart zemini, biraz koyu kağıt
                    oxblood: '#6E1F24',    // Ana marka rengi - kan kırmızısı
                    oxbloodDark: '#4A1418',
                    charcoal: '#241E1B',   // Metin / kesim tahtası siyahı
                    brass: '#A9793D',      // Pirinç / bakır vurgu
                    brassLight: '#C79B5C',
                    sage: '#535F45'        // Ot yeşili, çok az kullanılacak
                }
            },
            fontFamily: {
                serif: ['Fraunces', 'serif'],
                sans: ['"Work Sans"', 'sans-serif'],
                mono: ['"IBM Plex Mono"', 'monospace']
            }
        }
    }
}
