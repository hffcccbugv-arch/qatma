/* ==========================================================
   الملف: js/menu.js
   المسؤول: مازن (صفحة المنيو)
   ----------------------------------------------------------
   المنيو معمول زي كتاب: array فيها مسارات الصور،
   و index بيتحرك صفحتين كل ما تدوس على زرار.
   ========================================================== */

var pages = [
  'menu-pages/menu-1.jpg',
  'menu-pages/menu-2.jpg',
  'menu-pages/menu-3.jpg',
  'menu-pages/menu-4.jpg',
  'menu-pages/menu-5.jpg',
  'menu-pages/menu-6.jpg',
  'menu-pages/menu-7.jpg',
  'menu-pages/menu-8.jpg'
];

var index = 0;   // أول صفحة في الكتاب

// بيحط الصفحتين اللي عند الـ index في الكتاب
function showPages() {
  document.getElementById('page-right').src = pages[index];
  document.getElementById('page-left').src = pages[index + 1];
  document.getElementById('page-num').textContent = (index + 1) + ' - ' + (index + 2) + ' من ' + pages.length;
}

function nextPage() {
  if (index + 2 < pages.length) {
    index = index + 2;
    showPages();
  }
}

function prevPage() {
  if (index - 2 >= 0) {
    index = index - 2;
    showPages();
  }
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

showPages();
showCartCount();
