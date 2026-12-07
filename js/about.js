/* Our story page: reservation form + bag counter + mobile menu */

var form = document.getElementById('reservationForm');
var dateField = document.getElementById('reservationDate');
var feedback = document.getElementById('reservationFeedback');

function setMinDate() {
  var today = new Date();
  var local = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
  dateField.min = local.toISOString().slice(0, 10);
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  var data = new FormData(form);
  var message = 'حجز طاولة في قطمة\n';
  message += 'الاسم: ' + data.get('name') + '\n';
  message += 'الموبايل: ' + data.get('phone') + '\n';
  message += 'التاريخ: ' + data.get('date') + '\n';
  message += 'الوقت: ' + data.get('time') + '\n';
  message += 'عدد الأفراد: ' + data.get('guests');

  window.open('https://wa.me/201000000000?text=' + encodeURIComponent(message), '_blank');

  feedback.textContent = 'شكرًا يا ' + data.get('name') + '! حجزك جاهز تبعته على واتساب.';

  form.reset();
  setMinDate();
});

function updateBagCount() {
  var saved = localStorage.getItem('qatma_bag');
  var bag = saved ? JSON.parse(saved) : [];
  var count = 0;

  for (var i = 0; i < bag.length; i++) {
    count = count + bag[i].qty;
  }

  document.getElementById('headerCartCount').textContent = count;
}

var mobileBtn = document.getElementById('mobileMenuBtn');
var nav = document.getElementById('mainNav');

mobileBtn.addEventListener('click', function () {
  nav.classList.toggle('open');
});

setMinDate();
updateBagCount();
