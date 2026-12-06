/* ==========================================================
   الملف: js/contact.js
   المسؤول: يوسف ب + عمر ب (صفحة كلمنا)
   ----------------------------------------------------------
   وظيفتين بس:
   ١) تلوين النجوم لحد اللي المستخدم يدوس عليه (setStars).
   ٢) التحقق من الرسالة وعرض رسالة شكر (sendFeedback).
   ========================================================== */

var rating = 0;   // عدد النجوم اللي اختارها المستخدم

// النجوم
function setStars(value) {
  rating = value;

  var buttons = document.querySelectorAll('#stars button');

  for (var i = 0; i < buttons.length; i++) {
    if (i < value) {
      buttons[i].classList.add('on');    
    } else {
      buttons[i].classList.remove('on'); 
    }
  }
}

// إرسال الرسالة
function sendFeedback() {
  var name = document.getElementById('msg-name').value;
  var text = document.getElementById('msg-text').value;

  if (name === '' || text === '') {
    alert('اكتب اسمك ورسالتك.');
    return;
  }

  document.getElementById('msg-success').classList.add('show');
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
