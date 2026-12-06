/* ==========================================================
   ملف الجافاسكريبت الوحيد في الموقع — مطعم قطمة
   ----------------------------------------------------------
   الملف ده وظيفته ٣ حاجات بس:
   ١) يضيف الأصناف في سلة، والسلة محفوظة في متصفح الزائر.
   ٢) يعرض السلة ويحسب الإجمالي في صفحة الأوردر.
   ٣) يجهّز رسالة الطلب ويفتح واتساب.

   ليه بنستخدم localStorage؟
   لأن الموقع "ستاتيك" (ملفات HTML و CSS بس، مفيش سيرفر ولا قاعدة بيانات).
   فمفيش مكان على السيرفر نخزن فيه السلة. localStorage مكان صغير جوه
   المتصفح نفسه بيحفظ نص، ويفضل موجود لو قفلت الصفحة وفتحتها تاني.
   ========================================================== */

// ---------- ١) ثوابت الموقع ----------
var CART_KEY = 'qatma_cart';        // اسم المفتاح اللي بنخزن بيه السلة
var ORDERS_KEY = 'qatma_orders';    // اسم المفتاح اللي بنخزن بيه الطلبات
var RESTAURANT_PHONE = '201001234567'; // رقم واتساب المطعم بصيغة دولية (بدون +)

// ---------- ٢) نقرأ السلة من المتصفح ----------
// بنجيب النص المحفوظ، ولو مفيش بنرجع مصفوفة فاضية [].
function getCart() {
  var saved = localStorage.getItem(CART_KEY);
  if (!saved) {
    return [];
  }
  return JSON.parse(saved);   // JSON.parse بتحوّل النص لمصفوفة جافاسكريبت
}

// ---------- ٣) نحفظ السلة ----------
// JSON.stringify بتحوّل المصفوفة لنص عشان localStorage بيخزن نص بس.
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

// ---------- ٤) نضيف صنف للسلة ----------
// الدالة دي بتتنادى من زرار "أضف" في صفحة المنيو: addItem(this)
// وبنقرأ من الزرار نفسه: data-id و data-name و data-price
function addItem(button) {
  var id = button.dataset.id;
  var name = button.dataset.name;
  var price = Number(button.dataset.price);   // Number بتحوّل النص لرقم

  var cart = getCart();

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

  saveCart(cart);

  // تنبيه صغير على الزرار نفسه إن الصنف اتضاف
  button.textContent = 'اتضاف ✓';
  setTimeout(function () {
    button.textContent = 'أضف';
  }, 1200);
}

// ---------- ٥) نعدّل الكمية ----------
// diff = +1 لما ندوس زائد، و -1 لما ندوس ناقص
function changeQty(id, diff) {
  var cart = getCart();

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty = cart[i].qty + diff;

      // لو الكمية وصلت صفر بنشيل الصنف من السلة
      if (cart[i].qty <= 0) {
        cart.splice(i, 1);
      }
      break;   // لقينا الصنف خلاص، مفيش داعي نكمل لوب
    }
  }

  saveCart(cart);
  renderCart();
}

// ---------- ٦) نحذف صنف ----------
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

// ---------- ٧) نحسب الإجمالي ----------
function cartTotal() {
  var cart = getCart();
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    total = total + cart[i].price * cart[i].qty;
  }

  return total;
}

// ---------- ٨) نعرض عدد الأصناف في الهيدر ----------
// العنصر id="cart-count" موجود في الهيدر في كل الصفحات
function updateCartCount() {
  var el = document.getElementById('cart-count');
  if (!el) {
    return;
  }

  var cart = getCart();
  var count = 0;

  for (var i = 0; i < cart.length; i++) {
    count = count + cart[i].qty;
  }

  el.textContent = count > 0 ? ' (' + count + ')' : '';
}

// ---------- ٩) نرسم السلة في صفحة الأوردر ----------
function renderCart() {
  var box = document.getElementById('cart-box');
  if (!box) {
    return;   // احنا مش في صفحة الأوردر
  }

  var totalEl = document.getElementById('cart-total');
  var cart = getCart();

  // لو السلة فاضية بنكتب رسالة ونوقف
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

// ---------- ١٠) نجهّز نص الطلب ونبعته على واتساب ----------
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

  // بنحفظ الطلب في المتصفح عشان يظهر في صفحة "الطلبات المحفوظة"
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

  // بنفتح واتساب وبنحط نص الرسالة في اللينك
  // encodeURIComponent بتحوّل النص لصيغة تنفع تتحط في لينك
  var link = 'https://wa.me/' + RESTAURANT_PHONE + '?text=' + encodeURIComponent(message);
  window.open(link, '_blank');

  // بنفضّي السلة بعد ما الطلب اتبعت
  saveCart([]);
  renderCart();
  alert('طلبك جاهز في واتساب. دوس إرسال عشان يوصل للمطعم.');
}

// ---------- ١١) حفظ الطلب في المتصفح ----------
function saveOrder(order) {
  var orders = getOrders();
  orders.unshift(order);   // unshift بتحط الطلب الجديد في أول الليستة
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

// ---------- ١٢) قراءة الطلبات المحفوظة ----------
function getOrders() {
  var saved = localStorage.getItem(ORDERS_KEY);
  if (!saved) {
    return [];
  }
  return JSON.parse(saved);
}

// ---------- ١٣) عرض الطلبات في صفحة orders.html ----------
function renderOrders() {
  var box = document.getElementById('orders-box');
  if (!box) {
    return;   // احنا مش في صفحة الطلبات
  }

  var orders = getOrders();

  if (orders.length === 0) {
    box.innerHTML = '<p class="empty-note">مفيش طلبات محفوظة لحد دلوقتي. اعمل أوردر من <a href="menu.html">المنيو</a> وشوفه هنا.</p>';
    return;
  }

  var html = '';

  for (var i = 0; i < orders.length; i++) {
    var order = orders[i];

    // بنجمع أسماء الأصناف في سطر واحد
    var itemsText = '';
    for (var j = 0; j < order.items.length; j++) {
      itemsText += order.items[j].name + ' × ' + order.items[j].qty;
      if (j < order.items.length - 1) {
        itemsText += '، ';
      }
    }

    html += '<div class="order-record">' +
              '<h3>' + order.name + ' — ' + order.total + ' جنيه</h3>' +
              '<p>' + itemsText + '</p>' +
              '<p>' + order.type + ' · ' + order.phone + ' · ' + order.time + '</p>' +
            '</div>';
  }

  box.innerHTML = html;
}

// ---------- ١٤) مسح كل الطلبات ----------
function clearOrders() {
  var sure = confirm('متأكد إنك عايز تمسح كل الطلبات المحفوظة؟');
  if (sure) {
    localStorage.removeItem(ORDERS_KEY);
    renderOrders();
  }
}

// ---------- ١٥) التشغيل أول ما الصفحة تفتح ----------
// كل صفحة بتنادي الملف ده، فبنسأل: احنا في أنهي صفحة ونشتغل على قدها
updateCartCount();
renderCart();
renderOrders();
