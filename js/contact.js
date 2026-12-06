/* Contact page: complaint form + star rating + bag counter + mobile menu */

var rating = 0;
var stars = document.querySelectorAll('[data-rating]');

for (var i = 0; i < stars.length; i++) {
  stars[i].addEventListener('click', function () {
    rating = Number(this.dataset.rating);

    for (var j = 0; j < stars.length; j++) {
      if (Number(stars[j].dataset.rating) <= rating) {
        stars[j].classList.add('selected');
      } else {
        stars[j].classList.remove('selected');
      }
    }

    document.getElementById('ratingHint').textContent = 'اخترت ' + rating + ' من ٥ نجوم.';
    document.getElementById('ratingFeedback').textContent = '';
  });
}

document.getElementById('submitRating').addEventListener('click', function () {
  var box = document.getElementById('ratingFeedback');

  if (rating === 0) {
    box.textContent = 'اختار عدد النجوم الأول.';
  } else {
    box.textContent = 'شكرًا على تقييمك!';
  }
});

document.getElementById('complaintForm').addEventListener('submit', function (event) {
  event.preventDefault();
  document.getElementById('complaintFeedback').textContent =
    'وصلتنا رسالتك، شكرًا إنك قلت لنا. (الفورم تجريبي ومش بيتبعت لسيرفر)';
  event.target.reset();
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

updateBagCount();
