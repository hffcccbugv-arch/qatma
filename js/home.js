/* Home page: bag counter + mobile menu */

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

var stars = document.querySelectorAll('#homeStars [data-rating]');
var hint = document.getElementById('homeRatingHint');

for (var i = 0; i < stars.length; i++) {
  stars[i].addEventListener('click', function () {
    var rating = Number(this.dataset.rating);

    for (var j = 0; j < stars.length; j++) {
      if (Number(stars[j].dataset.rating) <= rating) {
        stars[j].classList.add('selected');
      } else {
        stars[j].classList.remove('selected');
      }
    }

    hint.textContent = 'You selected ' + rating + ' out of 5 stars. Send it on the feedback page.';
  });
}

updateBagCount();
