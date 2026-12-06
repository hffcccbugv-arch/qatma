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

updateBagCount();
