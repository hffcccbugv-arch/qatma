/* ==========================================================
   الملف: js/home.js
   المسؤول: يوسف أ (صفحة الرئيسية)
   ----------------------------------------------------------
   ملف صغير: بيعرض عدد الأصناف اللي في السلة في الهيدر.
   السلة محفوظة في المتصفح تحت الاسم qatma_cart.
   ========================================================== */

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
