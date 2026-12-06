/* Order page: delivery menu, bag, checkout */

var PRODUCTS = [
  {id:1,  name:'صينية الشيش',            cat:'oriental',   price:650, tag:'صواني شرقي', desc:'صينية الشيش على الطريقة الشرقية.', img:'images/kebab.jpg'},
  {id:2,  name:'صينية الشواية',          cat:'oriental',   price:1200, tag:'صواني شرقي', desc:'تشكيلة مشويات مع الإضافات.', img:'images/kebab.jpg'},
  {id:3,  name:'شوربة لسان عصفور',       cat:'soups',      price:35,  tag:'الشوربات',   desc:'شوربة لسان عصفور.', img:''},
  {id:4,  name:'شوربة فراخ بالكريمة',    cat:'soups',      price:140, tag:'الشوربات',   desc:'شوربة فراخ بالكريمة.', img:'images/chicken.jpg'},
  {id:5,  name:'فتة شاورما فراخ',        cat:'fattah',     price:140, tag:'فتة',        desc:'فتة شاورما فراخ.', img:'images/shawarma.jpg'},
  {id:6,  name:'فتة شاورما لحم',         cat:'fattah',     price:165, tag:'فتة',        desc:'فتة شاورما لحم.', img:'images/shawarma.jpg'},
  {id:7,  name:'محشي مشكل',              cat:'mahshi',     price:65,  tag:'المحاشي',    desc:'سعر يبدأ من 65 جنيه.', img:''},
  {id:8,  name:'محشي ورق عنب',           cat:'mahshi',     price:85,  tag:'المحاشي',    desc:'سعر يبدأ من 85 جنيه.', img:''},
  {id:9,  name:'ممبار',                  cat:'mahshi',     price:200, tag:'المحاشي',    desc:'ممبار.', img:''},
  {id:10, name:'مكرونة بشاميل',          cat:'pasta',      price:170, tag:'المكرونات',  desc:'مكرونة بشاميل.', img:''},
  {id:11, name:'نيجرسكو',                cat:'pasta',      price:190, tag:'المكرونات',  desc:'نيجرسكو.', img:''},
  {id:12, name:'فراخ ألفريدو',           cat:'pasta',      price:190, tag:'المكرونات',  desc:'فراخ ألفريدو.', img:'images/chicken.jpg'},
  {id:13, name:'أرز',                    cat:'appetizers', price:35,  tag:'المقبلات',   desc:'أرز.', img:''},
  {id:14, name:'سمبوسة جبنة',            cat:'appetizers', price:75,  tag:'المقبلات',   desc:'سمبوسة جبنة.', img:''},
  {id:15, name:'حواوشي',                 cat:'appetizers', price:140, tag:'المقبلات',   desc:'حواوشي.', img:''},
  {id:16, name:'سلطة بلدي',              cat:'appetizers', price:35,  tag:'المقبلات',   desc:'طماطم وخيار وبصل وبقدونس.', img:'images/salad.jpg'},
  {id:17, name:'حمص بالطحينة',           cat:'appetizers', price:30,  tag:'المقبلات',   desc:'حمص طازة بالطحينة وزيت الزيتون.', img:'images/hummus.jpg'},
  {id:18, name:'طاجن بطاطس سادة',        cat:'casseroles', price:45,  tag:'الطواجن',    desc:'طاجن بطاطس سادة.', img:''},
  {id:19, name:'طاجن ملوخية',            cat:'casseroles', price:50,  tag:'الطواجن',    desc:'طاجن ملوخية.', img:''},
  {id:20, name:'طاجن بامية سادة',        cat:'casseroles', price:50,  tag:'الطواجن',    desc:'طاجن بامية سادة.', img:''},
  {id:21, name:'اسكليت فراخ',            cat:'skillet',    price:210, tag:'اسكليت',     desc:'اسكليت فراخ.', img:'images/chicken.jpg'},
  {id:22, name:'اسكليت كبدة',            cat:'skillet',    price:260, tag:'اسكليت',     desc:'اسكليت كبدة.', img:'images/kebab.jpg'},
  {id:23, name:'شيش طاووق',              cat:'grills',     price:145, tag:'المشويات',   desc:'السعر للربع كيلو؛ نصف كيلو 265، كيلو 520.', img:'images/shish.jpg', pop:true},
  {id:24, name:'كفتة',                   cat:'grills',     price:255, tag:'المشويات',   desc:'السعر للربع كيلو؛ نصف كيلو 500، كيلو 990.', img:'images/kebab.jpg'},
  {id:25, name:'ريش ضاني',               cat:'grills',     price:320, tag:'المشويات',   desc:'السعر للربع كيلو؛ كيلو 1200.', img:'images/kebab.jpg'},
  {id:26, name:'فراخ تكا',               cat:'grills',     price:105, tag:'المشويات',   desc:'السعر للربع كيلو؛ نصف كيلو 210، كيلو 410.', img:'images/chicken.jpg'},
  {id:27, name:'شاورما فراخ',            cat:'shawarma',   price:80,  tag:'الشاورما',   desc:'صاج شاورما فراخ.', img:'images/shawarma.jpg', pop:true},
  {id:28, name:'شاورما لحم',             cat:'shawarma',   price:100, tag:'الشاورما',   desc:'صاج شاورما لحم.', img:'images/shawarma.jpg'},
  {id:29, name:'بوول شاورما فراخ',       cat:'shawarma',   price:265, tag:'الشاورما',   desc:'طبق شاورما فراخ.', img:'images/shawarma.jpg'},
  {id:30, name:'سندوتش شيش',             cat:'sandwiches', price:110, tag:'السندوتشات', desc:'سندوتش شيش.', img:'images/shish.jpg'},
  {id:31, name:'سندوتش كفتة',            cat:'sandwiches', price:110, tag:'السندوتشات', desc:'سندوتش كفتة.', img:'images/kebab.jpg'},
  {id:32, name:'سندوتش بطاطس',           cat:'sandwiches', price:45,  tag:'السندوتشات', desc:'سندوتش بطاطس.', img:''},
  {id:33, name:'عربي دبل فراخ',          cat:'arabi',      price:200, tag:'عربي',       desc:'عربي دبل فراخ.', img:'images/chicken.jpg'},
  {id:34, name:'كلاسيك تشيكن برجر',      cat:'burgers',    price:160, tag:'البرجر',     desc:'Classic Chick Burger.', img:'images/chicken.jpg'},
  {id:35, name:'إكستريم بيف برجر',       cat:'burgers',    price:230, tag:'البرجر',     desc:'Extreme Beef Burger.', img:'images/kebab.jpg'},
  {id:36, name:'كريسبي 3 قطع',           cat:'crispy',     price:195, tag:'الكريسبي',   desc:'3 قطع كريسبي مع البطاطس والإضافات.', img:'images/chicken.jpg'},
  {id:37, name:'بطاطس فريز',             cat:'fries',      price:35,  tag:'البطاطس',    desc:'بطاطس فريز.', img:''},
  {id:38, name:'Chocolate Brownie',      cat:'desserts',   price:105, tag:'Sweet ending', desc:'Rich chocolate brownie, soft in the middle.', img:'images/dessert.jpg', pop:true},
  {id:39, name:'Berry Cheesecake',       cat:'desserts',   price:125, tag:'A little treat', desc:'Creamy cheesecake with a sweet berry topping.', img:'images/dessert.jpg'},
  {id:40, name:'Iced Coffee',            cat:'icedcoffee', price:75,  tag:'Iced coffee', desc:'Smooth coffee served cold over ice.', img:'images/lemonade.jpg', pop:true}
];

var CATEGORIES = [
  ['oriental', 'الصواني الشرقية'],
  ['soups', 'الشوربات'],
  ['fattah', 'الفتة'],
  ['mahshi', 'المحاشي'],
  ['pasta', 'المكرونات'],
  ['appetizers', 'المقبلات والإضافات'],
  ['casseroles', 'الطواجن'],
  ['skillet', 'الإسكليت'],
  ['grills', 'المشويات'],
  ['shawarma', 'الشاورما'],
  ['sandwiches', 'السندوتشات'],
  ['arabi', 'العربي'],
  ['burgers', 'البرجر'],
  ['crispy', 'الكريسبي'],
  ['fries', 'البطاطس'],
  ['desserts', 'الحلويات'],
  ['icedcoffee', 'الآيس كوفي']
];

var DELIVERY_FEE = 35;
var activeCategory = 'popular';

function money(value) {
  return value.toLocaleString('en-EG') + ' ج.م';
}

function getBag() {
  var saved = localStorage.getItem('qatma_bag');
  return saved ? JSON.parse(saved) : [];
}

function saveBag(bag) {
  localStorage.setItem('qatma_bag', JSON.stringify(bag));
}

function findProduct(id) {
  for (var i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].id === id) {
      return PRODUCTS[i];
    }
  }
  return null;
}

function quantityOf(id) {
  var bag = getBag();

  for (var i = 0; i < bag.length; i++) {
    if (bag[i].id === id) {
      return bag[i].qty;
    }
  }
  return 0;
}

function bagCount() {
  var bag = getBag();
  var count = 0;

  for (var i = 0; i < bag.length; i++) {
    count = count + bag[i].qty;
  }
  return count;
}

function subtotal() {
  var bag = getBag();
  var total = 0;

  for (var i = 0; i < bag.length; i++) {
    total = total + findProduct(bag[i].id).price * bag[i].qty;
  }
  return total;
}

function productCard(product) {
  var photo = product.img
    ? '<div class="product-photo" style="background-image:url(' + product.img + ')"><span class="product-label">' + product.tag + '</span></div>'
    : '<div class="product-text-banner"><span class="product-label">' + product.tag + '</span><span class="product-monogram">Q.</span></div>';

  return '<article class="delivery-card">' + photo +
    '<div class="product-details">' +
      '<div class="product-title-line"><h3>' + product.name + '</h3><span class="product-price">' + money(product.price) + '</span></div>' +
      '<p>' + product.desc + '</p>' +
      '<div class="product-actions">' +
        '<div class="quantity-stepper">' +
          '<button type="button" onclick="changeQty(' + product.id + ', -1)">−</button>' +
          '<span>' + quantityOf(product.id) + '</span>' +
          '<button type="button" onclick="changeQty(' + product.id + ', 1)">+</button>' +
        '</div>' +
        '<button class="add-cart-btn" type="button" onclick="addItem(' + product.id + ')">أضف إلى السلة +</button>' +
      '</div>' +
    '</div></article>';
}

function renderTabs() {
  var tabs = document.getElementById('categoryTabs');
  var html = '<button type="button" class="' + (activeCategory === 'popular' ? 'active' : '') + '" onclick="setCategory(\'popular\')">الأكثر طلبًا</button>';
  html += '<button type="button" class="' + (activeCategory === 'all' ? 'active' : '') + '" onclick="setCategory(\'all\')">كل الأصناف</button>';

  for (var i = 0; i < CATEGORIES.length; i++) {
    var active = activeCategory === CATEGORIES[i][0] ? 'active' : '';
    html += '<button type="button" class="' + active + '" onclick="setCategory(\'' + CATEGORIES[i][0] + '\')">' + CATEGORIES[i][1] + '</button>';
  }

  tabs.innerHTML = html;
}

function renderProducts() {
  var list = [];

  for (var i = 0; i < PRODUCTS.length; i++) {
    var product = PRODUCTS[i];

    if (activeCategory === 'popular' && product.pop) {
      list.push(product);
    } else if (activeCategory === 'all') {
      list.push(product);
    } else if (product.cat === activeCategory) {
      list.push(product);
    }
  }

  var grid = document.getElementById('deliveryGrid');
  var html = '';

  for (var j = 0; j < list.length; j++) {
    html += productCard(list[j]);
  }

  grid.innerHTML = html || '<div class="empty-category">لا توجد أصناف في هذا التصنيف.</div>';
  renderTabs();
}

function setCategory(category) {
  activeCategory = category;
  renderProducts();
}

function changeQty(id, delta) {
  var bag = getBag();
  var found = false;

  for (var i = 0; i < bag.length; i++) {
    if (bag[i].id === id) {
      bag[i].qty = bag[i].qty + delta;
      found = true;

      if (bag[i].qty <= 0) {
        bag.splice(i, 1);
      }
      break;
    }
  }

  if (!found && delta > 0) {
    bag.push({ id: id, qty: 1 });
  }

  saveBag(bag);
  renderProducts();
  renderBag();
}

function addItem(id) {
  var bag = getBag();
  var found = false;

  for (var i = 0; i < bag.length; i++) {
    if (bag[i].id === id) {
      bag[i].qty = bag[i].qty + 1;
      found = true;
    }
  }

  if (!found) {
    bag.push({ id: id, qty: 1 });
  }

  saveBag(bag);
  renderProducts();
  renderBag();
  showToast('Added to your bag.');
}

function renderBag() {
  var bag = getBag();
  var count = bagCount();
  var sub = subtotal();
  var fee = count ? DELIVERY_FEE : 0;

  document.getElementById('headerCartCount').textContent = count;
  document.getElementById('drawerCount').textContent = count + (count === 1 ? ' item' : ' items');
  document.getElementById('subtotal').textContent = money(sub);
  document.getElementById('deliveryFee').textContent = money(fee);
  document.getElementById('grandTotal').textContent = money(sub + fee);
  document.getElementById('checkoutSubtotal').textContent = money(sub);
  document.getElementById('checkoutDelivery').textContent = money(fee);
  document.getElementById('checkoutGrandTotal').textContent = money(sub + fee);

  var box = document.getElementById('cartItems');

  if (bag.length === 0) {
    box.innerHTML = '<div class="empty-bag"><span>♡</span><b>Your bag is waiting.</b><small>Add something delicious from our menu.</small></div>';
    return;
  }

  var html = '';

  for (var i = 0; i < bag.length; i++) {
    var product = findProduct(bag[i].id);
    html += '<div class="cart-line"><div><h4>' + product.name + '</h4>' +
      '<small>' + money(product.price) + ' each · ' + money(product.price * bag[i].qty) + '</small></div>' +
      '<div class="cart-line-right"><div class="quantity-stepper">' +
        '<button type="button" onclick="changeQty(' + product.id + ', -1)">−</button>' +
        '<span>' + bag[i].qty + '</span>' +
        '<button type="button" onclick="changeQty(' + product.id + ', 1)">+</button>' +
      '</div></div></div>';
  }

  box.innerHTML = html;
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('drawerShade').classList.add('show');
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('drawerShade').classList.remove('show');
}

function showToast(message) {
  var toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(function () {
    toast.classList.remove('show');
  }, 2100);
}

document.getElementById('openCart').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
document.getElementById('drawerShade').addEventListener('click', closeCart);

document.getElementById('goCheckout').addEventListener('click', function () {
  if (bagCount() === 0) {
    showToast('Your bag is empty — choose something first.');
    return;
  }

  closeCart();
  document.getElementById('checkoutShade').classList.add('show');
});

document.getElementById('closeCheckout').addEventListener('click', function () {
  document.getElementById('checkoutShade').classList.remove('show');
});

document.getElementById('checkoutForm').addEventListener('submit', function (event) {
  event.preventDefault();

  var data = new FormData(event.target);
  var bag = getBag();
  var message = 'New order from the Qatmah website\n';
  message += '----------------\n';

  for (var i = 0; i < bag.length; i++) {
    var product = findProduct(bag[i].id);
    message += '• ' + product.name + ' × ' + bag[i].qty + ' = ' + money(product.price * bag[i].qty) + '\n';
  }

  message += '----------------\n';
  message += 'Subtotal: ' + money(subtotal()) + '\n';
  message += 'Delivery: ' + money(DELIVERY_FEE) + '\n';
  message += 'Total: ' + money(subtotal() + DELIVERY_FEE) + '\n';
  message += 'Name: ' + data.get('name') + '\n';
  message += 'Phone: ' + data.get('phone') + '\n';
  message += 'Address: ' + data.get('address') + '\n';

  if (data.get('notes')) {
    message += 'Notes: ' + data.get('notes') + '\n';
  }

  window.open('https://wa.me/201001234567?text=' + encodeURIComponent(message), '_blank');

  document.getElementById('checkoutFeedback').innerHTML =
    '<b>Thank you, ' + data.get('name') + '!</b><br>Your order is ready to send on WhatsApp. Total: ' + money(subtotal() + DELIVERY_FEE) + '.';

  saveBag([]);
  renderProducts();
  renderBag();
  event.target.reset();
});

var mobileBtn = document.getElementById('mobileMenuBtn');
var nav = document.getElementById('mainNav');

mobileBtn.addEventListener('click', function () {
  nav.classList.toggle('open');
});

renderProducts();
renderBag();
