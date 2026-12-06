/* ==========================================================
   الملف: js/menu.js
   المسؤول: يوسف برديسي
   ----------------------------------------------------------
   الجافاسكريبت بتاع صفحة المنيو بس. وظيفته:
   ١) يضيف الصنف في السلة لما ندوس "أضف".
   ٢) يعرض عدد الأصناف في الهيدر.

   ليه localStorage؟ لأن الموقع ملفات ثابتة (مفيش سيرفر)،
   فبنخزّن السلة جوه متصفح الزائر نفسه.
   ========================================================== */

// ---------- ١) إضافة صنف للسلة ----------
// الدالة دي بتتنادى من زرار "أضف": onclick="addToCart(this)"
function addToCart(button) {
  // بنقرأ بيانات الصنف من الزرار نفسه (data-id و data-name و data-price)
  var id = button.dataset.id;
  var name = button.dataset.name;
  var price = Number(button.dataset.price);

  // بنجيب السلة القديمة من المتصفح
  var saved = localStorage.getItem('qatma_cart');
  var cart = [];
  if (saved) {
    cart = JSON.parse(saved);
  }

  // بندور على الصنف: لو موجود بنزود الكمية، لو جديد بنضيفه
  var found = null;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      found = cart[i];
    }
  }

  if (found) {
    found.qty = found.qty + 1;
  } else {
    cart.push({ id: id, name: name, price: price, qty: 1 });
  }

  // بنحفظ السلة تاني (JSON.stringify بتحوّل المصفوفة لنص)
  localStorage.setItem('qatma_cart', JSON.stringify(cart));

  // تغيير نص الزرار ثانية واحدة عشان العميل يحس إنه اتداس
  button.textContent = 'اتضاف ✓';
  setTimeout(function () {
    button.textContent = 'أضف';
  }, 1200);

  showCartCount();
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

// ---------- ٣) التشغيل أول ما الصفحة تفتح ----------
showCartCount();
