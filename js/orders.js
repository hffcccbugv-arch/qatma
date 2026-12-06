/* ==========================================================
   الملف: js/orders.js
   المسؤول: مازن محمد رشاد
   ----------------------------------------------------------
   الجافاسكريبت بتاع صفحة "الطلبات المحفوظة" بس. وظيفته:
   ١) يقرأ الطلبات اللي اتحفظت في المتصفح ويعرضها.
   ٢) يمسح كل الطلبات لو المطعم عايز.

   ملاحظة: الطلبات متخزنة في متصفح الجهاز اللي عمل الطلب،
   مش على سيرفر، لأن الموقع كله ملفات ثابتة.
   ========================================================== */

// ---------- ١) نقرأ الطلبات ----------
function getOrders() {
  var saved = localStorage.getItem('qatma_orders');
  if (!saved) {
    return [];
  }
  return JSON.parse(saved);
}

// ---------- ٢) نعرض الطلبات ----------
function renderOrders() {
  var box = document.getElementById('orders-box');
  if (!box) {
    return;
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

// ---------- ٣) مسح كل الطلبات ----------
function clearOrders() {
  var sure = confirm('متأكد إنك عايز تمسح كل الطلبات المحفوظة؟');
  if (sure) {
    localStorage.removeItem('qatma_orders');
    renderOrders();
  }
}

// ---------- ٤) التشغيل ----------
renderOrders();
