// Neva Bricks - Ortak Tailwind Konfigürasyonu
// Bu dosya, Tailwind CDN script'inden HEMEN SONRA her sayfada çağrılmalıdır.
tailwind.config = {
    theme: {
        extend: {
            colors: {
                neva: {
                    anthracite: '#1e232a', // Kömür Karası
                    terracotta: '#c85a32', // Tuğla Turuncusu
                    cement: '#f3f4f6',     // Çimento Tonu
                    darkCement: '#e5e7eb',
                    clay: '#a04120'
                }
            },
            fontFamily: {
                serif: ['Playfair Display', 'serif'],
                sans: ['Plus Jakarta Sans', 'sans-serif']
            }
        }
    }
}
