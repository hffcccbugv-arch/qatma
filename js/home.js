/* ==========================================================
   الملف: js/home.js
   المسؤول: مازن محمد رشاد
   ----------------------------------------------------------
   الجافاسكريبت بتاع الصفحة الرئيسية بس. بيعمل حاجتين صغيرين:
   ١) يعرض عدد الأصناف اللي في السلة في الهيدر.
   ٢) يحط سنة الحقوق في الفوتر أوتوماتيك.
   ========================================================== */

// ---------- ١) عدد الأصناف في السلة ----------
// السلة محفوظة في المتصفح تحت الاسم qatma_cart (نفس الاسم في كل الصفحات)
function showCartCount() {
  var el = document.getElementById('cart-count');
  if (!el) {
    return;   // لو العنصر مش موجود في الصفحة، منعملش حاجة
  }

  var saved = localStorage.getItem('qatma_cart');
  if (!saved) {
    return;   // مفيش سلة محفوظة
  }

  var cart = JSON.parse(saved);   // بنحوّل النص لمصفوفة
  var count = 0;

  for (var i = 0; i < cart.length; i++) {
    count = count + cart[i].qty;   // بنجمع الكميات
  }

  el.textContent = count > 0 ? ' (' + count + ')' : '';
}

// ---------- ٢) سنة الحقوق ----------
// new Date().getFullYear() بترجع السنة الحالية
var yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ---------- ٣) نشغّل الدوال ----------
showCartCount();
