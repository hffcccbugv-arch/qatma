/* ==========================================================
   الملف: js/about.js
   المسؤول: عمر أ (صفحة عن المطعم والحجز)
   ----------------------------------------------------------
   وظيفتين بس:
   ١) تجهيز رسالة الحجز وفتح واتساب.
   ٢) عرض عدد الأصناف في السلة.
   ========================================================== */

// الحجز
function submitReservation() {
  var name = document.getElementById('res-name').value;
  var phone = document.getElementById('res-phone').value;
  var date = document.getElementById('res-date').value;
  var guests = document.getElementById('res-guests').value;
  var time = document.getElementById('res-time').value;

  if (name === '' || phone === '' || date === '') {
    alert('اكتب الاسم والموبايل والتاريخ.');
    return;
  }

  var message = 'حجز طاولة في قطمة\n';
  message += 'الاسم: ' + name + '\n';
  message += 'الموبايل: ' + phone + '\n';
  message += 'التاريخ: ' + date + '\n';
  message += 'الوقت: ' + time + '\n';
  message += 'عدد الأفراد: ' + guests;

  window.open('https://wa.me/201001234567?text=' + encodeURIComponent(message), '_blank');

  document.getElementById('res-success').classList.add('show');
}

// عدد الأصناف في السلة
function showCartCount() {
  var el = document.getElementById('cart-count');
  if (!el) {
    return;
  }

  var saved = localStorage.getItem('qatma_cart');
  if (!saved) {
    return;
  }

  var cart = JSON.parse(saved);
  var count = 0;

  for (var i = 0; i < cart.length; i++) {
    count = count + cart[i].qty;
  }

  el.textContent = count;
}

showCartCount();
