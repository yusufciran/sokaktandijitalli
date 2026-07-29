// Neva Bricks - İnteraktif Malzeme ve Sürdürülebilirlik Simülatörü
// Kullanıldığı sayfa: surdurulebilirlik.html

document.addEventListener('DOMContentLoaded', () => {
    const rangeBeton = document.getElementById('rangeBeton');
    const rangeCelik = document.getElementById('rangeCelik');
    const rangeAhsap = document.getElementById('rangeAhsap');

    if (!rangeBeton || !rangeCelik || !rangeAhsap) return; // Bu sayfada simülatör yoksa çık

    const valBeton = document.getElementById('valBeton');
    const valCelik = document.getElementById('valCelik');
    const valAhsap = document.getElementById('valAhsap');

    const simSismikVal = document.getElementById('simSismikVal');
    const simSismikBar = document.getElementById('simSismikBar');

    const simKarbonVal = document.getElementById('simKarbonVal');
    const simKarbonBar = document.getElementById('simKarbonBar');

    const simYalitimVal = document.getElementById('simYalitimVal');
    const simYalitimBar = document.getElementById('simYalitimBar');

    const simAdvice = document.getElementById('simAdvice');

    function updateSimulator() {
        const b = parseInt(rangeBeton.value);
        const c = parseInt(rangeCelik.value);
        const a = parseInt(rangeAhsap.value);

        valBeton.innerText = b + "%";
        valCelik.innerText = c + "%";
        valAhsap.innerText = a + "%";

        const sismikPuan = Math.min(100, Math.round((b * 0.9) + (c * 1.2)));
        simSismikBar.style.width = sismikPuan + "%";

        if (sismikPuan < 40) {
            simSismikVal.innerText = "Yetersiz / Kritik";
            simSismikBar.className = "bg-red-500 h-full transition-all duration-300";
        } else if (sismikPuan >= 40 && sismikPuan < 70) {
            simSismikVal.innerText = "Standart Mukavemet";
            simSismikBar.className = "bg-neva-terracotta h-full transition-all duration-300";
        } else {
            simSismikVal.innerText = "Üstün Sismik Direnç (9+ Hasarsız)";
            simSismikBar.className = "bg-green-500 h-full transition-all duration-300";
        }

        const karbonPuan = Math.max(10, Math.min(100, Math.round((b * 1.3) + (c * 0.6) - (a * 0.8))));
        simKarbonBar.style.width = karbonPuan + "%";

        if (karbonPuan > 75) {
            simKarbonVal.innerText = "Çok Yüksek CO₂";
            simKarbonBar.className = "bg-red-500 h-full transition-all duration-300";
        } else if (karbonPuan >= 45 && karbonPuan <= 75) {
            simKarbonVal.innerText = "Dengelenmiş CO₂";
            simKarbonBar.className = "bg-amber-500 h-full transition-all duration-300";
        } else {
            simKarbonVal.innerText = "Sıfır Karbon Ekolojik";
            simKarbonBar.className = "bg-green-500 h-full transition-all duration-300";
        }

        const yalitimPuan = Math.min(100, Math.round((a * 1.5) + (b * 0.3)));
        simYalitimBar.style.width = yalitimPuan + "%";
        simYalitimVal.innerText = "%" + yalitimPuan;

        if (b > 60 && a < 15) {
            simAdvice.innerText = "Rijitlik yüksek, sismik güvenlik başarılı. Ancak karbon ayak izini düşürmek için ahşap oranını biraz artırıp yeşil enerji çözümleri entegre etmenizi öneririz.";
        } else if (c > 50 && b < 30) {
            simAdvice.innerText = "Çelik yapının esnekliği mükemmel seviyede. Deprem direnci maksimumdur. Isı yalıtımını mükemmelleştirmek için kil ve ahşap panel kaplamaları önceliklendirin.";
        } else if (a > 35 && b > 30) {
            simAdvice.innerText = "Beton temel dayanımı ile ahşabın yüksek yalıtımı ve düşük karbonu bir araya geldi. Neva ekolojik standartlarına en yakın ve en dengeli, kusursuz mimari seçim.";
        } else {
            simAdvice.innerText = "Oranlar dengeli görünüyor. Sismik izolatör sistemleriyle desteklenecek bu tasarım, hem yeşil sertifikalara uygunluk sağlar hem de aileniz için tam koruma sunar.";
        }
    }

    rangeBeton.addEventListener('input', updateSimulator);
    rangeCelik.addEventListener('input', updateSimulator);
    rangeAhsap.addEventListener('input', updateSimulator);

    updateSimulator();

    // Simülasyon değerlerini İletişim sayfasına aktarma (query string ile)
    window.applySimValuesToContact = function () {
        const b = rangeBeton.value;
        const c = rangeCelik.value;
        const a = rangeAhsap.value;
        window.location.href = `iletisim.html?beton=${b}&celik=${c}&ahsap=${a}`;
    };
});
