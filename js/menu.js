/* Menu page: the menu book + bag counter + mobile menu */

var pages = [
  'menu-pages/menu-1.jpg',
  'menu-pages/menu-2.jpg',
  'menu-pages/menu-3.jpg',
  'menu-pages/menu-4.jpg',
  'menu-pages/menu-5.jpg',
  'menu-pages/menu-6.jpg',
  'menu-pages/menu-7.jpg',
  'menu-pages/menu-8.jpg'
];

var index = 0;

function preloadNext() {
  if (index + 2 < pages.length) {
    new Image().src = pages[index + 2];
    new Image().src = pages[index + 3];
  }
}

function showPages() {
  document.getElementById('pageRight').src = pages[index];
  document.getElementById('pageLeft').src = pages[index + 1];
  document.getElementById('pageNumber').textContent =
    'PAGES ' + (index + 1) + ' - ' + (index + 2) + ' OF ' + pages.length;

  preloadNext();
}

function nextPage() {
  if (index + 2 < pages.length) {
    index = index + 2;
    showPages();
  }
}

function prevPage() {
  if (index - 2 >= 0) {
    index = index - 2;
    showPages();
  }
}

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

showPages();
updateBagCount();
