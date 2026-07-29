// VELOX OTOMOTİV — ortak site davranışları
document.addEventListener('DOMContentLoaded', function () {

  /* Mobil menü */
  var burger = document.getElementById('burgerBtn');
  var drawer = document.getElementById('mobileDrawer');
  var closeBtn = document.getElementById('drawerClose');
  if (burger && drawer) {
    burger.addEventListener('click', function () { drawer.classList.add('open'); });
  }
  if (closeBtn && drawer) {
    closeBtn.addEventListener('click', function () { drawer.classList.remove('open'); });
  }
  if (drawer) {
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { drawer.classList.remove('open'); });
    });
  }

  /* Header — scroll durumunda gölge/arkaplan yoğunluğu */
  var header = document.getElementById('siteHeader');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 12) header.style.boxShadow = '0 8px 24px rgba(18,22,27,.08)';
      else header.style.boxShadow = 'none';
    });
  }

  /* Scroll reveal */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* FAQ akordeon */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* VIP Transfer tahmini fiyat hesaplayıcı (bilgilendirme amaçlı, kesin fiyat değildir) */
  var estForm = document.getElementById('estimatorForm');
  if (estForm) {
    var routeSelect = document.getElementById('estRoute');
    var vehicleSelect = document.getElementById('estVehicle');
    var resultValue = document.getElementById('estResultValue');

    var baseByRoute = {
      'bursa-saw': 2800,
      'bursa-ist': 3200,
      'bursa-yalova': 900,
      'bursa-sehiriçi': 650
    };
    var multiplierByVehicle = {
      'sedan': 1,
      'vito': 1.35,
      'sprinter': 1.7
    };

    function calc() {
      var route = routeSelect.value;
      var vehicle = vehicleSelect.value;
      var base = baseByRoute[route] || 0;
      var mult = multiplierByVehicle[vehicle] || 1;
      var total = Math.round((base * mult) / 10) * 10;
      resultValue.textContent = total.toLocaleString('tr-TR') + ' ₺';
    }

    routeSelect.addEventListener('change', calc);
    vehicleSelect.addEventListener('change', calc);
    calc();

    estForm.addEventListener('submit', function (e) { e.preventDefault(); });
  }

  /* Hizmetler sekmeleri (hizmetler.html) */
  var tabButtons = document.querySelectorAll('.svc-tab-btn');
  if (tabButtons.length) {
    tabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-target');
        document.querySelectorAll('.svc-tab-btn').forEach(function (b) { b.classList.remove('active'); });
        document.querySelectorAll('.svc-panel').forEach(function (p) { p.classList.remove('active'); });
        btn.classList.add('active');
        document.getElementById(target).classList.add('active');
      });
    });
  }
});
