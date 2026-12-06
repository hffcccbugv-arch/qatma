/* ==========================================================
   الملف: js/about.js
   المسؤول: عمر هشام
   ----------------------------------------------------------
   الجافاسكريبت بتاع صفحة "عن المطعم" بس. وظيفته:
   ١) يفتح ويقفل الأسئلة الشائعة.
   ٢) يعرض عدد الأصناف في الهيدر.
   ========================================================== */

// ---------- ١) فتح وقفل سؤال ----------
// الدالة دي بتتنادى من زرار السؤال: onclick="toggleFaq(this)"
function toggleFaq(button) {
  // الجواب هو العنصر اللي بعد الزرار في نفس الـ div
  var item = button.parentElement;
  var answer = item.querySelector('.faq-answer');
  var plus = button.querySelector('.plus');

  // classList.toggle بتضيف الكلاس لو مش موجود، وتشيله لو موجود
  answer.classList.toggle('open');

  // بنغيّر علامة + لـ − حسب الحالة
  if (answer.classList.contains('open')) {
    plus.textContent = '−';
  } else {
    plus.textContent = '+';
  }
}

// ---------- ٢) عدد الأصناف في الهيدر ----------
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

  el.textContent = count > 0 ? ' (' + count + ')' : '';
}

// ---------- ٣) التشغيل ----------
showCartCount();
