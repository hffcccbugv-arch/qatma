/* ==========================================================
   الملف: js/order.js
   المسؤول: يوسف الناظر
   ----------------------------------------------------------
   الجافاسكريبت بتاع صفحة الأوردر بس. وظيفته:
   ١) يعرض السلة اللي اتعملت في صفحة المنيو.
   ٢) يعدّل الكمية أو يحذف صنف ويحسب الإجمالي.
   ٣) ياخد بيانات العميل ويفتح واتساب برسالة الطلب.
   ٤) يحفظ الطلب في المتصفح عشان يظهر في صفحة الطلبات.
   ========================================================== */

// ---------- ١) نقرأ السلة ----------
function getCart() {
  var saved = localStorage.getItem('qatma_cart');
  if (!saved) {
    return [];               // مفيش حاجة محفوظة → مصفوفة فاضية
  }
  return JSON.parse(saved);
}

// ---------- ٢) نحفظ السلة ----------
function saveCart(cart) {
  localStorage.setItem('qatma_cart', JSON.stringify(cart));
}

// ---------- ٣) نحسب الإجمالي ----------
function cartTotal() {
  var cart = getCart();
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    total = total + cart[i].price * cart[i].qty;
  }

  return total;
}

// ---------- ٤) نعدّل الكمية ----------
// diff = -1 لما ندوس ناقص، و +1 لما ندوس زائد
function changeQty(id, diff) {
  var cart = getCart();

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty = cart[i].qty + diff;

      // لو الكمية وصلت صفر بنشيل الصنف من السلة
      if (cart[i].qty <= 0) {
        cart.splice(i, 1);
      }
      break;   // لقينا الصنف، مفيش داعي نكمل لوب
    }
  }

  saveCart(cart);
  renderCart();
}

// ---------- ٥) نحذف صنف ----------
function removeItem(id) {
  var cart = getCart();

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart.splice(i, 1);
      break;
    }
  }

  saveCart(cart);
  renderCart();
}

// ---------- ٦) نرسم السلة في الصفحة ----------
function renderCart() {
  var box = document.getElementById('cart-box');
  if (!box) {
    return;
  }

  var totalEl = document.getElementById('cart-total');
  var cart = getCart();

  // لو السلة فاضية
  if (cart.length === 0) {
    box.innerHTML = '<p class="empty-note">السلة فاضية. اختار من <a href="menu.html">المنيو</a> الأول.</p>';
    totalEl.textContent = '0';
    return;
  }

  // بنبني HTML لكل صنف ونحطه جوه الصندوق
  var html = '';

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var lineTotal = item.price * item.qty;

    html += '<div class="cart-line">' +
              '<div>' +
                '<strong>' + item.name + '</strong><br>' +
                '<small>' + item.price + ' × ' + item.qty + ' = ' + lineTotal + ' جنيه</small>' +
              '</div>' +
              '<div class="qty-box">' +
                '<button class="qty-btn" onclick="changeQty(\'' + item.id + '\', -1)">−</button>' +
                '<span>' + item.qty + '</span>' +
                '<button class="qty-btn" onclick="changeQty(\'' + item.id + '\', 1)">+</button>' +
                '<button class="remove-btn" onclick="removeItem(\'' + item.id + '\')">حذف</button>' +
              '</div>' +
            '</div>';
  }

  box.innerHTML = html;
  totalEl.textContent = cartTotal();
}

// ---------- ٧) إتمام الطلب ----------
function submitOrder() {
  var cart = getCart();

  if (cart.length === 0) {
    alert('السلة فاضية، اختار من المنيو الأول.');
    return;
  }

  // بنقرأ اللي العميل كتبه في الفورم
  var name = document.getElementById('name').value;
  var phone = document.getElementById('phone').value;
  var type = document.getElementById('type').value;
  var address = document.getElementById('address').value;
  var notes = document.getElementById('notes').value;

  // تحقق بسيط: الاسم والموبايل مطلوبين
  if (name === '' || phone === '') {
    alert('اكتب اسمك ورقم الموبايل الأول.');
    return;
  }

  // بنبني نص الرسالة سطر سطر
  var message = 'أوردر جديد من موقع قطمة\n';
  message += '--------------------\n';

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    message += '• ' + item.name + ' × ' + item.qty + ' = ' + (item.price * item.qty) + ' جنيه\n';
  }

  message += '--------------------\n';
  message += 'الإجمالي: ' + cartTotal() + ' جنيه\n';
  message += 'الاسم: ' + name + '\n';
  message += 'الموبايل: ' + phone + '\n';
  message += 'نوع الطلب: ' + type + '\n';

  if (address !== '') {
    message += 'العنوان: ' + address + '\n';
  }
  if (notes !== '') {
    message += 'ملاحظات: ' + notes + '\n';
  }

  // بنحفظ الطلب في المتصفح (يظهر في صفحة الطلبات المحفوظة)
  saveOrder({
    name: name,
    phone: phone,
    type: type,
    address: address,
    notes: notes,
    total: cartTotal(),
    items: cart,
    time: new Date().toLocaleString('ar-EG')
  });

  // بنفتح واتساب والرسالة جاهزة.
  // encodeURIComponent بتحوّل النص لصيغة تنفع تتحط في لينك.
  var link = 'https://wa.me/201001234567?text=' + encodeURIComponent(message);
  window.open(link, '_blank');

  // بنفضّي السلة بعد ما الطلب اتبعت
  saveCart([]);
  renderCart();
  alert('طلبك جاهز في واتساب. دوس إرسال عشان يوصل للمطعم.');
}

// ---------- ٨) حفظ الطلب ----------
function saveOrder(order) {
  var saved = localStorage.getItem('qatma_orders');
  var orders = [];
  if (saved) {
    orders = JSON.parse(saved);
  }

  orders.unshift(order);   // unshift بتحط الطلب الجديد في أول الليستة
  localStorage.setItem('qatma_orders', JSON.stringify(orders));
}

// ---------- ٩) التشغيل أول ما الصفحة تفتح ----------
renderCart();
