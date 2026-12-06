/* ==========================================================
   الملف: js/order.js
   المسؤول: زياد (صفحة الأوردر أونلاين)
   ----------------------------------------------------------
   وظايف الملف:
   ١) إضافة طبق للسلة (addToCart).
   ٢) عرض السلة في الدرج (renderCart).
   ٣) تعديل الكمية أو حذف صنف.
   ٤) تجهيز رسالة الطلب وفتح واتساب (submitOrder).

   السلة بتتخزن في localStorage لأن الموقع ملفات ثابتة (مفيش سيرفر).
   ========================================================== */

var CART_KEY = 'qatma_cart';

// قراءة السلة
function getCart() {
  var saved = localStorage.getItem(CART_KEY);
  if (!saved) {
    return [];
  }
  return JSON.parse(saved);
}

// حفظ السلة
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// إضافة طبق
// بتتنادى من زرار «أضف»: addToCart(this)
function addToCart(button) {
  var id = button.dataset.id;
  var name = button.dataset.name;
  var price = Number(button.dataset.price);

  var cart = getCart();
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

  saveCart(cart);
  renderCart();
  openCart();
}

// الإجمالي
function cartTotal() {
  var cart = getCart();
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    total = total + cart[i].price * cart[i].qty;
  }

  return total;
}

// عرض السلة
function renderCart() {
  var box = document.getElementById('cart-items');
  var cart = getCart();

 
  var countEl = document.getElementById('cart-count');
  var inlineEl = document.getElementById('cart-count-inline');
  var count = 0;
  for (var i = 0; i < cart.length; i++) {
    count = count + cart[i].qty;
  }
  if (countEl) { countEl.textContent = count; }
  if (inlineEl) { inlineEl.textContent = count; }

  // لو السلة فاضية
  if (cart.length === 0) {
    box.innerHTML = '<p style="color:var(--muted); font-size:14px;">السلة فاضية. اختار من فوق.</p>';
  } else {
    var html = '';
    for (var j = 0; j < cart.length; j++) {
      var item = cart[j];
      html += '<div class="cart-line">' +
                '<div><b>' + item.name + '</b><small>' + item.price + ' × ' + item.qty + ' = ' + (item.price * item.qty) + ' جنيه</small></div>' +
                '<div class="qty">' +
                  '<button onclick="changeQty(\'' + item.id + '\', -1)">−</button>' +
                  '<span>' + item.qty + '</span>' +
                  '<button onclick="changeQty(\'' + item.id + '\', 1)">+</button>' +
                '</div>' +
              '</div>';
    }
    box.innerHTML = html;
  }

  // الإجمالي في الدرج والشيك أوت
  document.getElementById('cart-total').textContent = cartTotal();
  document.getElementById('checkout-total').textContent = cartTotal();
  updateSummary();
}

// ملخص الشيك أوت
function updateSummary() {
  var box = document.getElementById('checkout-summary');
  var cart = getCart();

  if (cart.length === 0) {
    box.innerHTML = '<p class="summary-line">السلة فاضية لحد دلوقتي.</p>';
    return;
  }

  var html = '';
  for (var i = 0; i < cart.length; i++) {
    html += '<div class="summary-line"><span>' + cart[i].name + ' × ' + cart[i].qty + '</span><span>' + (cart[i].price * cart[i].qty) + ' جنيه</span></div>';
  }
  box.innerHTML = html;
}

// تعديل الكمية
function changeQty(id, diff) {
  var cart = getCart();

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty = cart[i].qty + diff;
      if (cart[i].qty <= 0) {
        cart.splice(i, 1);  
      }
      break;
    }
  }

  saveCart(cart);
  renderCart();
}

// فتح وقفل الدرج
function openCart() {
  document.body.classList.add('cart-open');
}

function closeCart() {
  document.body.classList.remove('cart-open');
}

// تأكيد الطلب
function submitOrder() {
  var cart = getCart();

  if (cart.length === 0) {
    alert('السلة فاضية، اختار طبق الأول.');
    return;
  }

  var name = document.getElementById('name').value;
  var phone = document.getElementById('phone').value;
  var address = document.getElementById('address').value;
  var notes = document.getElementById('notes').value;

  if (name === '' || phone === '' || address === '') {
    alert('اكتب الاسم والموبايل والعنوان.');
    return;
  }

  var message = 'أوردر جديد من موقع قطمة\n';
  message += '--------------------\n';

  for (var i = 0; i < cart.length; i++) {
    message += '• ' + cart[i].name + ' × ' + cart[i].qty + ' = ' + (cart[i].price * cart[i].qty) + ' جنيه\n';
  }

  message += '--------------------\n';
  message += 'الإجمالي: ' + cartTotal() + ' جنيه\n';
  message += 'الاسم: ' + name + '\n';
  message += 'الموبايل: ' + phone + '\n';
  message += 'العنوان: ' + address + '\n';
  if (notes !== '') {
    message += 'ملاحظات: ' + notes + '\n';
  }

  // encodeURIComponent بتحوّل النص لصيغة تنفع في لينك
  window.open('https://wa.me/201001234567?text=' + encodeURIComponent(message), '_blank');

  saveCart([]);
  renderCart();
  closeCart();
  alert('طلبك جاهز في واتساب، دوس إرسال.');
}

// التشغيل
renderCart();
