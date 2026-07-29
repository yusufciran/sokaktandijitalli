// Neva Bricks - Proje Veritabanı
// Bu dosya projelerimiz.html ve index.html (öne çıkanlar) tarafından ortak kullanılır.

const projectsData = [
    {
        title: "Neva Flora Evleri",
        category: "Konut",
        filter: "residential",
        locationYear: "İstanbul, TR | 2024",
        sismik: "Sismik İzolatörlü (9+ Depreme Dayanıklı)",
        desc: "Neva Flora Evleri, İstanbul'un kuzey çeperinde, çevredeki yeşil floraya sadık kalarak inşa edildi. Sürdürülebilir lamine ahşap kolon kiriş sistemleri ve radye temel üzerine yerleştirilen modern çelik mafsallarla sismik dayanıklılığı dünya standartlarındadır. Sıfır çöp felsefesiyle her konutun kendi enerjisini üretmesi amaçlanmıştır.",
        beton: 40, celik: 35, ahsap: 25,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Terra Loft Rezidans",
        category: "Konut",
        filter: "residential",
        locationYear: "İzmir, TR | 2025",
        sismik: "Karbon-Takviyeli Radye Temel",
        desc: "Geleneksel kırmızı kil tuğla cephenin brüt betonun soğuk modernliği ile buluştuğu eşsiz bir tasarım. Geniş açıklıkları geçen çelik makas sistemi sayesinde kolonsuz iç mekanlar kurgulandı. Tavan yüksekliği 4.2 metre olup doğal gün ışığından maksimum faydalanma sağlar.",
        beton: 50, celik: 40, ahsap: 10,
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Kanyon Villa Serisi",
        category: "Konut",
        filter: "residential",
        locationYear: "Muğla, TR | 2023",
        sismik: "Kaya Ankrajı & Çelik Konsol",
        desc: "Sarp dağ yamacında, araziye minimum hafriyat müdahalesi ile tasarlanan lüks villalar. Altlarında kaya bloklarına gömülü 12 metrelik çelik ankraj sistemleri yer alır. Masif lamine çam ağacı ve traverten kaplamaların uyumu üst düzey bir mikro-iklim yalıtımı oluşturur.",
        beton: 30, celik: 45, ahsap: 25,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Ege Bahçe Konutları",
        category: "Konut",
        filter: "residential",
        locationYear: "Çeşme, TR | 2026",
        sismik: "Taban İzolatörlü Kayma Sistemi",
        desc: "Zeytin bahçeleri arasına serpiştirilmiş, tek katlı ve geniş taşmalı saçakları olan yazlık konut adası. Taban izolatörleri sayesinde deprem sırasında yapı yatay hareketi absorbe ederek üst yapıya aktarmaz. Doğal taş ve kireç sıva dış cephede nefes alabilirliği sağlar.",
        beton: 35, celik: 30, ahsap: 35,
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Bricks Hub Teknopark",
        category: "Endüstriyel",
        filter: "industrial",
        locationYear: "Kocaeli, TR | 2024",
        sismik: "Dairesel Sismik Damper Teknolojisi",
        desc: "Kocaeli sanayi merkezinde yer alan devasa ar-ge yerleşkesi. Büyük makinelerin titreşimini absorbe edecek ve her türlü yer hareketinde hasarsız kalmayı garanti eden ağır çelik karkas sistemi uygulanmıştır. Brüt beton dökümü olan tüm alanlar özel silim makineleriyle ham estetiğe kavuşturulmuştur.",
        beton: 60, celik: 35, ahsap: 5,
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Neva Lojistik Merkezi",
        category: "Endüstriyel",
        filter: "industrial",
        locationYear: "Bursa, TR | 2022",
        sismik: "Çelik Kafes Strüktür",
        desc: "Bursa'da inşa edilen lojistik üssü, tamamen demonte edilebilir geri dönüştürülebilir çelik makaslarla kuruldu. 36 metrelik geniş kolon açıklığıyla yüksek hacimli depolamaya izin verirken, tavanındaki yeşil çatı sistemiyle bina içi sıcaklığı klimasız dengede tutar.",
        beton: 55, celik: 40, ahsap: 5,
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Karaköy Zanaat Ofisleri",
        category: "Endüstriyel",
        filter: "industrial",
        locationYear: "İstanbul, TR | 2023",
        sismik: "Çelik Güçlendirmeli Yığma Sistem",
        desc: "Karaköy'ün tarihi dokusundaki eski bir imalathanenin brüt beton cepheler, modüler çelik asma katlar ve kireç harçlı doğal tuğla kaplamalarla yeni nesil yaratıcı ajans ofislerine dönüştürülmesi projesidir.",
        beton: 45, celik: 35, ahsap: 20,
        image: "https://images.unsplash.com/photo-1640456515038-ef2d57134703?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Orta Anadolu Fabrika Kampüsü",
        category: "Endüstriyel",
        filter: "industrial",
        locationYear: "Eskişehir, TR | 2025",
        sismik: "İkincil Çelik Perde Güçlendirme",
        desc: "Ağır sanayi üretim hattına ev sahipliği yapan bu tesis, 42 metrelik açıklıkları tek parça çelik kirişlerle geçerek kesintisiz üretim akışına imkân tanır. Cephedeki güneş kırıcı paneller enerji tüketimini %30 azaltır.",
        beton: 65, celik: 30, ahsap: 5,
        image: "https://images.unsplash.com/photo-1580983230786-2c3a1f4a8b7c?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Tarihi Değirmen Restorasyonu",
        category: "Restorasyon",
        filter: "restoration",
        locationYear: "Edirne, TR | 2022",
        sismik: "Mikro-Kazıklı Çelik Güçlendirme",
        desc: "19. yüzyıldan kalan tarihi un değirmeni, killi toprak tuğlalarının özgün harçlarla tamamlanması ve yapının içine gizlenen ince çelik tendonlarla sismik açıdan tamamen korunaklı hale getirilmesiyle kültürel sergi alanına dönüştürülmüştür.",
        beton: 20, celik: 50, ahsap: 30,
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Konak Sürdürülebilir Yenileme",
        category: "Restorasyon",
        filter: "restoration",
        locationYear: "Aydın, TR | 2024",
        sismik: "Karbon Fiber Lifli Duvar Güçlendirme",
        desc: "Ege mimarisinin en asil taş konaklarından biri olan bu yapı, harç aralarına yapılan mikro enjeksiyonlar ve karbon sargı sistemleri ile olası sarsıntılara karşı ilk günkü heybetiyle ayakta duracak şekilde restore edilmiştir.",
        beton: 15, celik: 45, ahsap: 40,
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Sarnıç Kültür Merkezi",
        category: "Restorasyon",
        filter: "restoration",
        locationYear: "Gaziantep, TR | 2021",
        sismik: "Yatay Gergi Çelik Elemanları",
        desc: "Toprak altında asırlardır gizli kalmış taş kubbe yapısının, içerisine kurulan minimal çelik yürüme yolları ve havada duran cam platformlarla aslı bozulmadan çağdaş sanat müzesi haline getirilmesi başarısıdır.",
        beton: 10, celik: 60, ahsap: 30,
        image: "https://images.unsplash.com/photo-1579847111155-ef4a558066f2?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Mardin Taş Ev Canlandırması",
        category: "Restorasyon",
        filter: "restoration",
        locationYear: "Mardin, TR | 2025",
        sismik: "Enjeksiyon Destekli Yığma Güçlendirme",
        desc: "Sarı kalkerin bal peteği gibi işlendiği tarihi Mardin evi, orijinal taş dokusuna sadık kalınarak enjeksiyon harcı ve gizli çelik hatıllarla güçlendirilmiş, günümüz konforuna kavuşturulmuştur.",
        beton: 12, celik: 40, ahsap: 20,
        image: "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Eco-Grid Evi",
        category: "Sürdürülebilir",
        filter: "sustainable",
        locationYear: "Ankara, TR | 2025",
        sismik: "Hafif Çelik Karkas & Akıllı İzolatör",
        desc: "Türkiye'nin ilk karbon-negatif müstakil evi. Çatıdaki özel fotovoltaik cam kiremitleri sayesinde tüketiminin 3 katı elektrik üretir. Isınma tamamen toprak kaynaklı ısı pompası ve killi sıvaların doğal nem çekici özelliğiyle çözülmüştür.",
        beton: 20, celik: 40, ahsap: 40,
        image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Sıfır-Karbon Yaşam Çemberi",
        category: "Sürdürülebilir",
        filter: "sustainable",
        locationYear: "Bolu, TR | 2024",
        sismik: "Duble Lamine Ahşap Çerçeveler",
        desc: "Bolu ormanlarının kalbinde, ağaçların doğal büyüme çemberlerine paralel dizilmiş modüler ekolojik üniteler. Çimento yerine killi kireç harcı kullanılarak atmosfere salınan CO2 oranı sıfırlanmıştır.",
        beton: 15, celik: 30, ahsap: 55,
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Yeşil Çatı Kompleksi",
        category: "Sürdürülebilir",
        filter: "sustainable",
        locationYear: "Yalova, TR | 2023",
        sismik: "Modüler Konsol Çelik Sistem",
        desc: "Yalova kıyısında inşa edilen bu idari kompleks, yağmur sularını %100 oranında süzüp rezervuarlarda ve sulamada kullanan, biyolojik çeşitliliği çatıya taşıyan eşsiz bir ekosistem kurgulamaktadır.",
        beton: 30, celik: 50, ahsap: 20,
        image: "https://images.unsplash.com/photo-1531971589569-0d9370cbe1e5?auto=format&fit=crop&w=800&q=80"
    },
    {
        title: "Kapadokya Yeraltı Ekolojik Butik Otel",
        category: "Sürdürülebilir",
        filter: "sustainable",
        locationYear: "Nevşehir, TR | 2026",
        sismik: "Kaya Oygu Doğal Sönümleme",
        desc: "Volkanik tüf kayasının doğal ısı yalıtımından faydalanan yarı yeraltı butik otel projesi. Enerji ihtiyacının tamamı güneş ve jeotermal kaynaklardan karşılanır, kazı atığı taşlar peyzajda yeniden kullanılmıştır.",
        beton: 18, celik: 25, ahsap: 45,
        image: "https://images.unsplash.com/photo-1446822528528-16403fcc4452?auto=format&fit=crop&w=800&q=80"
    }
];

// ---- PROJE IZGARASI OLUŞTURMA (projelerimiz.html sayfasında kullanılır) ----
function renderProjectsGrid() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    grid.innerHTML = projectsData.map((p, index) => `
        <div class="project-card snap-item shrink-0 w-[85%] sm:w-[55%] md:w-full bg-neva-cement group overflow-hidden cursor-pointer" data-category="${p.filter}" data-index="${index}">
            <div class="relative h-[220px] sm:h-[280px] overflow-hidden bg-neva-anthracite">
                <img src="${p.image}" alt="${p.title}"
                     class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:opacity-80"
                     onerror="this.src='https://placehold.co/800x600/1e232a/c85a32?text=${encodeURIComponent(p.title)}';">
                <div class="absolute inset-0 bg-gradient-to-t from-neva-anthracite/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span class="text-white text-xs font-semibold tracking-wider flex items-center gap-2">
                        Projeyi İncele <i class="fa-solid fa-arrow-right-long text-neva-terracotta"></i>
                    </span>
                </div>
                <span class="absolute top-4 left-4 bg-neva-terracotta text-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider">${p.category}</span>
            </div>
            <div class="p-6 border-b-2 border-transparent group-hover:border-neva-terracotta transition-colors bg-white">
                <span class="text-[10px] font-bold tracking-widest text-neva-anthracite/40 uppercase block mb-1">${p.locationYear}</span>
                <h3 class="text-base sm:text-lg font-serif font-bold text-neva-anthracite group-hover:text-neva-terracotta transition-colors">${p.title}</h3>
                <p class="text-xs text-neva-anthracite/60 mt-2 line-clamp-2">${p.desc}</p>
            </div>
        </div>
    `).join('');

    initProjectInteractions();
}

// ---- ÖNE ÇIKAN PROJELER (index.html anasayfada kullanılır) ----
function renderFeaturedProjects() {
    const grid = document.getElementById('featuredProjectsGrid');
    if (!grid) return;

    const featuredIndexes = [0, 4, 12]; // Konut, Endüstriyel, Sürdürülebilir birer örnek
    grid.innerHTML = featuredIndexes.map(index => {
        const p = projectsData[index];
        return `
        <a href="projelerimiz.html" class="group block bg-neva-cement overflow-hidden">
            <div class="relative h-[240px] sm:h-[300px] overflow-hidden bg-neva-anthracite">
                <img src="${p.image}" alt="${p.title}"
                     class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:opacity-80"
                     onerror="this.src='https://placehold.co/800x600/1e232a/c85a32?text=${encodeURIComponent(p.title)}';">
                <span class="absolute top-4 left-4 bg-neva-terracotta text-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider">${p.category}</span>
                <div class="absolute inset-0 bg-gradient-to-t from-neva-anthracite/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span class="text-white text-xs font-semibold tracking-wider flex items-center gap-2">
                        Projeyi İncele <i class="fa-solid fa-arrow-right-long text-neva-terracotta"></i>
                    </span>
                </div>
            </div>
            <div class="p-6 border-b-2 border-transparent group-hover:border-neva-terracotta transition-colors bg-white">
                <span class="text-[10px] font-bold tracking-widest text-neva-anthracite/40 uppercase block mb-1">${p.locationYear}</span>
                <h3 class="text-base sm:text-lg font-serif font-bold text-neva-anthracite group-hover:text-neva-terracotta transition-colors">${p.title}</h3>
                <p class="text-xs text-neva-anthracite/60 mt-2 line-clamp-2">${p.desc}</p>
            </div>
        </a>`;
    }).join('');
}

// ---- FİLTRELEME + LIGHTBOX (projelerimiz.html) ----
function initProjectInteractions() {
    const filterButtons = document.querySelectorAll('#filterContainer button');
    const projectCards = document.querySelectorAll('.project-card');
    const projectsGrid = document.getElementById('projectsGrid');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => {
                b.classList.remove('border-neva-terracotta', 'text-neva-terracotta');
                b.classList.add('border-transparent', 'text-neva-anthracite/60');
            });
            btn.classList.add('border-neva-terracotta', 'text-neva-terracotta');
            btn.classList.remove('border-transparent', 'text-neva-anthracite/60');

            const filterVal = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterVal === 'all' || card.getAttribute('data-category') === filterVal) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });

            projectsGrid.scrollTo({ left: 0, behavior: 'smooth' });
        });
    });

    const projectLightbox = document.getElementById('projectLightbox');
    if (!projectLightbox) return;

    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCategory = document.getElementById('lightboxCategory');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxLocationYear = document.getElementById('lightboxLocationYear');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const closeLightbox = document.getElementById('closeLightbox');
    const lightboxOverlay = document.getElementById('lightboxOverlay');
    const prevProject = document.getElementById('prevProject');
    const nextProject = document.getElementById('nextProject');

    const betonBar = document.getElementById('betonBar');
    const betonBarVal = document.getElementById('betonBarVal');
    const celikBar = document.getElementById('celikBar');
    const celikBarVal = document.getElementById('celikBarVal');
    const ahsapBar = document.getElementById('ahsapBar');
    const ahsapBarVal = document.getElementById('ahsapBarVal');

    let currentActiveIndex = 0;

    function openLightboxAtIndex(index) {
        currentActiveIndex = parseInt(index);
        const data = projectsData[currentActiveIndex];

        lightboxImage.src = data.image;
        lightboxCategory.innerText = data.category.toUpperCase();
        lightboxTitle.innerText = data.title;
        lightboxLocationYear.innerText = data.locationYear + " | " + data.sismik;
        lightboxDesc.innerText = data.desc;

        betonBar.style.width = data.beton + "%";
        betonBarVal.innerText = "%" + data.beton;
        celikBar.style.width = data.celik + "%";
        celikBarVal.innerText = "%" + data.celik;
        ahsapBar.style.width = data.ahsap + "%";
        ahsapBarVal.innerText = "%" + data.ahsap;

        projectLightbox.classList.remove('hidden');
        setTimeout(() => {
            projectLightbox.classList.remove('opacity-0');
        }, 50);
    }

    function closeLightboxPanel() {
        projectLightbox.classList.add('opacity-0');
        setTimeout(() => {
            projectLightbox.classList.add('hidden');
        }, 300);
    }

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
            const idx = card.getAttribute('data-index');
            openLightboxAtIndex(idx);
        });
    });

    closeLightbox.addEventListener('click', closeLightboxPanel);
    lightboxOverlay.addEventListener('click', closeLightboxPanel);

    nextProject.addEventListener('click', (e) => {
        e.stopPropagation();
        let nextIndex = currentActiveIndex + 1;
        if (nextIndex >= projectsData.length) nextIndex = 0;
        openLightboxAtIndex(nextIndex);
    });

    prevProject.addEventListener('click', (e) => {
        e.stopPropagation();
        let prevIndex = currentActiveIndex - 1;
        if (prevIndex < 0) prevIndex = projectsData.length - 1;
        openLightboxAtIndex(prevIndex);
    });

    document.addEventListener('keydown', (e) => {
        if (!projectLightbox.classList.contains('hidden')) {
            if (e.key === 'ArrowRight') {
                nextProject.click();
            } else if (e.key === 'ArrowLeft') {
                prevProject.click();
            } else if (e.key === 'Escape') {
                closeLightboxPanel();
            }
        }
    });

    let touchStartX = 0;
    let touchEndX = 0;

    projectLightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    projectLightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipeGesture();
    }, { passive: true });

    function handleSwipeGesture() {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
            nextProject.click();
        } else if (touchEndX > touchStartX + swipeThreshold) {
            prevProject.click();
        }
    }
}
