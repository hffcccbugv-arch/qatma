/* ==========================================================
   js/qatma.js — ملف الجافاسكريبت الوحيد في الموقع كله.
   بيتحمّل في الخمس صفحات، وكل جزء بيشتغل بس لو عناصره موجودة:
   السلة · قائمة الموبايل · كتاب المنيو · الحجز · الشكاوى · الأوردر
   ========================================================== */
var BAG_KEY = 'qatma_bag', DELIVERY_FEE = 35, activeCategory = 'popular', menuIndex = 0;
var MENU_PAGES = ['menu-pages/menu-1.jpg','menu-pages/menu-2.jpg','menu-pages/menu-3.jpg','menu-pages/menu-4.jpg','menu-pages/menu-5.jpg','menu-pages/menu-6.jpg','menu-pages/menu-7.jpg','menu-pages/menu-8.jpg'];
var PRODUCTS = [
  {id:1,name:'صينية الشيش',cat:'oriental',price:650,tag:'صواني شرقي',desc:'صينية الشيش على الطريقة الشرقية.',img:'images/shish.jpg?v=2'},{id:2,name:'صينية الشواية',cat:'oriental',price:1200,tag:'صواني شرقي',desc:'تشكيلة مشويات مع الإضافات.',img:'images/kebab.jpg?v=2'},{id:3,name:'شوربة لسان عصفور',cat:'soups',price:35,tag:'الشوربات',desc:'شوربة لسان عصفور.',img:'images/64-soup.jpg?v=2'},
  {id:4,name:'شوربة فراخ بالكريمة',cat:'soups',price:140,tag:'الشوربات',desc:'شوربة فراخ بالكريمة.',img:'images/65-soup2.jpg?v=2'},{id:5,name:'فتة شاورما فراخ',cat:'fattah',price:140,tag:'فتة',desc:'فتة شاورما فراخ.',img:'images/shawarma.jpg?v=2'},{id:6,name:'فتة شاورما لحم',cat:'fattah',price:165,tag:'فتة',desc:'فتة شاورما لحم.',img:'images/shawarma.jpg?v=2'},
  {id:7,name:'محشي مشكل',cat:'mahshi',price:65,tag:'المحاشي',desc:'سعر يبدأ من 65 جنيه.',img:'images/57-mahshi2.jpg?v=2'},{id:8,name:'محشي ورق عنب',cat:'mahshi',price:85,tag:'المحاشي',desc:'سعر يبدأ من 85 جنيه.',img:'images/56-mahshi.jpg?v=2'},{id:9,name:'ممبار',cat:'mahshi',price:200,tag:'المحاشي',desc:'ممبار.',img:''},
  {id:10,name:'مكرونة بشاميل',cat:'pasta',price:170,tag:'المكرونات',desc:'مكرونة بشاميل.',img:'images/59-pasta.jpg?v=2'},{id:11,name:'نيجرسكو',cat:'pasta',price:190,tag:'المكرونات',desc:'نيجرسكو.',img:'images/59-pasta.jpg?v=2'},{id:12,name:'فراخ ألفريدو',cat:'pasta',price:190,tag:'المكرونات',desc:'فراخ ألفريدو.',img:'images/60-pasta3.jpg?v=2'},
  {id:13,name:'أرز',cat:'appetizers',price:35,tag:'المقبلات',desc:'أرز.',img:'images/62-rice2.jpg?v=2'},{id:14,name:'سمبوسة جبنة',cat:'appetizers',price:75,tag:'المقبلات',desc:'سمبوسة جبنة.',img:'images/63-sambousek.jpg?v=2'},{id:15,name:'حواوشي',cat:'appetizers',price:140,tag:'المقبلات',desc:'حواوشي.',img:'images/53-hawawshi3.jpg?v=2'},
  {id:16,name:'سلطة بلدي',cat:'appetizers',price:35,tag:'المقبلات',desc:'طماطم وخيار وبصل وبقدونس.',img:'images/salad.jpg?v=2',pop:true},{id:17,name:'حمص بالطحينة',cat:'appetizers',price:30,tag:'المقبلات',desc:'حمص طازة بالطحينة وزيت الزيتون.',img:'images/hummus.jpg?v=2',pop:true},{id:18,name:'طاجن بطاطس سادة',cat:'casseroles',price:45,tag:'الطواجن',desc:'طاجن بطاطس سادة.',img:'images/61-potato3.jpg?v=2'},
  {id:19,name:'طاجن ملوخية',cat:'casseroles',price:50,tag:'الطواجن',desc:'طاجن ملوخية.',img:'images/58-molokhia.jpg?v=2'},{id:20,name:'طاجن بامية سادة',cat:'casseroles',price:50,tag:'الطواجن',desc:'طاجن بامية سادة.',img:'images/49-bamia.jpg?v=2'},{id:21,name:'اسكليت فراخ',cat:'skillet',price:210,tag:'اسكليت',desc:'اسكليت فراخ.',img:'images/chicken.jpg?v=2'},
  {id:22,name:'اسكليت كبدة',cat:'skillet',price:260,tag:'اسكليت',desc:'اسكليت كبدة.',img:'images/55-liver.jpg?v=2'},{id:23,name:'شيش طاووق',cat:'grills',price:145,tag:'المشويات',desc:'السعر للربع كيلو؛ نصف كيلو 265، كيلو 520.',img:'images/shish.jpg?v=2',pop:true},{id:24,name:'كفتة',cat:'grills',price:255,tag:'المشويات',desc:'السعر للربع كيلو؛ نصف كيلو 500، كيلو 990.',img:'images/kebab.jpg?v=2',pop:true},
  {id:25,name:'ريش ضاني',cat:'grills',price:320,tag:'المشويات',desc:'السعر للربع كيلو؛ كيلو 1200.',img:'images/kebab.jpg?v=2'},{id:26,name:'فراخ تكا',cat:'grills',price:105,tag:'المشويات',desc:'السعر للربع كيلو؛ نصف كيلو 210، كيلو 410.',img:'images/chicken.jpg?v=2',pop:true},{id:27,name:'شاورما فراخ',cat:'shawarma',price:80,tag:'الشاورما',desc:'صاج شاورما فراخ.',img:'images/shawarma.jpg?v=2',pop:true},
  {id:28,name:'شاورما لحم',cat:'shawarma',price:100,tag:'الشاورما',desc:'صاج شاورما لحم.',img:'images/shawarma.jpg?v=2'},{id:29,name:'بوول شاورما فراخ',cat:'shawarma',price:265,tag:'الشاورما',desc:'طبق شاورما فراخ.',img:'images/shawarma.jpg?v=2'},{id:30,name:'سندوتش شيش',cat:'sandwiches',price:110,tag:'السندوتشات',desc:'سندوتش شيش.',img:'images/shish.jpg?v=2'},
  {id:31,name:'سندوتش كفتة',cat:'sandwiches',price:110,tag:'السندوتشات',desc:'سندوتش كفتة.',img:'images/kebab.jpg?v=2'},{id:32,name:'سندوتش بطاطس',cat:'sandwiches',price:45,tag:'السندوتشات',desc:'سندوتش بطاطس.',img:'images/52-fries.jpg?v=2'},{id:33,name:'عربي دبل فراخ',cat:'arabi',price:200,tag:'عربي',desc:'عربي دبل فراخ.',img:'images/chicken.jpg?v=2'},
  {id:34,name:'كلاسيك تشيكن برجر',cat:'burgers',price:160,tag:'البرجر',desc:'برجر فراخ كلاسيك.',img:'images/51-burger_chicken.jpg?v=2'},{id:35,name:'إكستريم بيف برجر',cat:'burgers',price:230,tag:'البرجر',desc:'برجر لحم إكستريم.',img:'images/50-burger_beef.jpg?v=2'},{id:36,name:'كريسبي 3 قطع',cat:'crispy',price:195,tag:'الكريسبي',desc:'3 قطع كريسبي مع البطاطس والإضافات.',img:'images/chicken.jpg?v=2'},
  {id:37,name:'بطاطس فريز',cat:'fries',price:35,tag:'البطاطس',desc:'بطاطس فريز.',img:'images/52-fries.jpg?v=2'},{id:38,name:'براوني شوكولاتة',cat:'desserts',price:105,tag:'الحلويات',desc:'براوني شوكولاتة طري من جوه.',img:'images/dessert.jpg?v=2'},{id:39,name:'تشيز كيك توت',cat:'desserts',price:125,tag:'الحلويات',desc:'تشيز كيك كريمي بصوص التوت.',img:'images/dessert.jpg?v=2'},
  {id:40,name:'آيس كوفي',cat:'icedcoffee',price:75,tag:'الآيس كوفي',desc:'قهوة باردة مع تلج.',img:'images/54-icedcoffee.jpg?v=2'}
];
var CATEGORIES = [['oriental','الصواني الشرقية'],['soups','الشوربات'],['fattah','الفتة'],['mahshi','المحاشي'],['pasta','المكرونات'],['appetizers','المقبلات والإضافات'],['casseroles','الطواجن'],['skillet','الإسكليت'],['grills','المشويات'],['shawarma','الشاورما'],['sandwiches','السندوتشات'],['arabi','العربي'],['burgers','البرجر'],['crispy','الكريسبي'],['fries','البطاطس'],['desserts','الحلويات'],['icedcoffee','الآيس كوفي']];
/* ---------- أدوات صغيرة ---------- */
function getBag() { try { var bag = JSON.parse(localStorage.getItem(BAG_KEY) || '[]'); return Array.isArray(bag) ? bag : []; } catch (error) { return []; } }
function saveBag(bag) { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); }
function bagCount() { var bag = getBag(), count = 0; for (var i = 0; i < bag.length; i++) { count = count + bag[i].qty; } return count; }
function setText(id, value) { var element = document.getElementById(id); if (element) { element.textContent = value; } }
function setClass(id, name, add) { var element = document.getElementById(id); if (element) { element.classList[add ? 'add' : 'remove'](name); } }
function on(id, type, handler) { var element = document.getElementById(id); if (element) { element.addEventListener(type, handler); } }
function money(value) { return value.toLocaleString('en-EG') + ' ج.م'; }
function findProduct(id) { for (var i = 0; i < PRODUCTS.length; i++) { if (PRODUCTS[i].id === id) { return PRODUCTS[i]; } } return null; }
function quantityOf(id) { var bag = getBag(); for (var i = 0; i < bag.length; i++) { if (bag[i].id === id) { return bag[i].qty; } } return 0; }
function subtotal() { var bag = getBag(), total = 0; for (var i = 0; i < bag.length; i++) { var product = findProduct(bag[i].id); if (product) { total = total + product.price * bag[i].qty; } } return total; }
/* ---------- قائمة الموبايل + تقليب كتاب المنيو ---------- */
on('mobileMenuBtn', 'click', function () { document.getElementById('mainNav').classList.toggle('open'); });
function showPages() { var right = document.getElementById('pageRight'), left = document.getElementById('pageLeft'); if (!right || !left) { return; }
  right.src = MENU_PAGES[menuIndex]; left.src = MENU_PAGES[menuIndex + 1]; setText('pageNumber', 'صفحة ' + (menuIndex + 1) + ' - ' + (menuIndex + 2) + ' من ' + MENU_PAGES.length);
  if (menuIndex + 2 < MENU_PAGES.length) { new Image().src = MENU_PAGES[menuIndex + 2]; } if (menuIndex + 3 < MENU_PAGES.length) { new Image().src = MENU_PAGES[menuIndex + 3]; } }
function nextPage() { if (menuIndex + 2 < MENU_PAGES.length) { menuIndex = menuIndex + 2; showPages(); } }
function prevPage() { if (menuIndex - 2 >= 0) { menuIndex = menuIndex - 2; showPages(); } }
/* ---------- حجز الطاولة + فورم الشكاوى ---------- */
function setMinDate() { var dateField = document.getElementById('reservationDate'); if (!dateField) { return; }
  var today = new Date(), local = new Date(today.getTime() - today.getTimezoneOffset() * 60000); dateField.min = local.toISOString().slice(0, 10); }
on('reservationForm', 'submit', function (event) { event.preventDefault(); var form = event.target, data = new FormData(form);
  var message = 'حجز طاولة في قطمة\n' + 'الاسم: ' + data.get('name') + '\n' + 'الموبايل: ' + data.get('phone') + '\n' + 'التاريخ: ' + data.get('date') + '\n' + 'الوقت: ' + data.get('time') + '\n' + 'عدد الأفراد: ' + data.get('guests');
  window.open('https://wa.me/201000000000?text=' + encodeURIComponent(message), '_blank');
  setText('reservationFeedback', 'شكرًا يا ' + data.get('name') + '! حجزك جاهز تبعته على واتساب.'); form.reset(); setMinDate(); });
on('complaintForm', 'submit', function (event) { event.preventDefault(); setText('complaintFeedback', 'وصلتنا رسالتك، شكرًا إنك قلت لنا. (الفورم تجريبي ومش بيتبعت لسيرفر)'); event.target.reset(); });
/* ---------- صفحة الأوردر: كروت الأصناف والتصنيفات ---------- */
function productCard(product) { var photo = product.img ? '<div class="product-photo" style="background-image:url(' + product.img + ')"><span class="product-label">' + product.tag + '</span></div>' : '<div class="product-text-banner"><span class="product-label">' + product.tag + '</span><span class="product-monogram">ق</span></div>';
  return '<article class="delivery-card">' + photo + '<div class="product-details"><div class="product-title-line"><h3>' + product.name + '</h3><span class="product-price">' + money(product.price) + '</span></div><p>' + product.desc + '</p><div class="product-actions"><div class="quantity-stepper"><button type="button" onclick="changeQty(' + product.id + ', -1)">−</button><span>' + quantityOf(product.id) + '</span><button type="button" onclick="changeQty(' + product.id + ', 1)">+</button></div><button class="add-cart-btn" type="button" onclick="addItem(' + product.id + ')">أضف إلى السلة +</button></div></div></article>'; }
function renderTabs() { var tabs = document.getElementById('categoryTabs'); if (!tabs) { return; }
  var html = '<button type="button" class="' + (activeCategory === 'popular' ? 'active' : '') + '" onclick="setCategory(\'popular\')">الأكثر طلبًا</button>' + '<button type="button" class="' + (activeCategory === 'all' ? 'active' : '') + '" onclick="setCategory(\'all\')">كل الأصناف</button>';
  for (var i = 0; i < CATEGORIES.length; i++) { html += '<button type="button" class="' + (activeCategory === CATEGORIES[i][0] ? 'active' : '') + '" onclick="setCategory(\'' + CATEGORIES[i][0] + '\')">' + CATEGORIES[i][1] + '</button>'; }
  tabs.innerHTML = html; }
function renderProducts() { var grid = document.getElementById('deliveryGrid'); if (!grid) { return; }
  var html = ''; for (var i = 0; i < PRODUCTS.length; i++) { var product = PRODUCTS[i]; if (activeCategory === 'all' || product.cat === activeCategory || (activeCategory === 'popular' && product.pop)) { html += productCard(product); } }
  grid.innerHTML = html || '<div class="empty-category">لا توجد أصناف في هذا التصنيف.</div>'; renderTabs(); }
function setCategory(category) { activeCategory = category; renderProducts(); }
/* ---------- السلة: تعديل الكميات + رسم درج السلة ---------- */
function changeQty(id, delta) { var bag = getBag(), position = -1; for (var i = 0; i < bag.length; i++) { if (bag[i].id === id) { position = i; break; } }
  if (position === -1) { if (delta > 0) { bag.push({ id: id, qty: 1 }); } } else { bag[position].qty = bag[position].qty + delta; if (bag[position].qty <= 0) { bag.splice(position, 1); } }
  saveBag(bag); renderProducts(); renderBag(); }
function addItem(id) { changeQty(id, 1); showToast('اتضاف للسلة.'); }
function renderBag() { var bag = getBag(), count = bagCount(), sub = subtotal(), fee = count ? DELIVERY_FEE : 0;
  setText('headerCartCount', count); setText('drawerCount', count + ' صنف'); setText('subtotal', money(sub)); setText('deliveryFee', money(fee));
  setText('grandTotal', money(sub + fee)); setText('checkoutSubtotal', money(sub)); setText('checkoutDelivery', money(fee)); setText('checkoutGrandTotal', money(sub + fee));
  var box = document.getElementById('cartItems'); if (!box) { return; } if (bag.length === 0) { box.innerHTML = '<div class="empty-bag"><span>♡</span><b>السلة فاضية.</b><small>ضيف حاجة حلوة من المنيو.</small></div>'; return; }
  var html = '';
  for (var i = 0; i < bag.length; i++) { var product = findProduct(bag[i].id); if (!product) { continue; } html += '<div class="cart-line"><div><h4>' + product.name + '</h4><small>' + money(product.price) + ' للواحد · ' + money(product.price * bag[i].qty) + '</small></div><div class="cart-line-right"><div class="quantity-stepper"><button type="button" onclick="changeQty(' + product.id + ', -1)">−</button><span>' + bag[i].qty + '</span><button type="button" onclick="changeQty(' + product.id + ', 1)">+</button></div></div></div>'; }
  box.innerHTML = html; }
function openCart() { setClass('cartDrawer', 'open', true); setClass('drawerShade', 'show', true); }
function closeCart() { setClass('cartDrawer', 'open', false); setClass('drawerShade', 'show', false); }
function showToast(message) { var toast = document.getElementById('toast'); if (!toast) { return; }
  toast.textContent = message; toast.classList.add('show'); setTimeout(function () { toast.classList.remove('show'); }, 2100); }
/* ---------- أزرار السلة وإتمام الطلب على واتساب ---------- */
on('openCart', 'click', openCart); on('closeCart', 'click', closeCart); on('drawerShade', 'click', closeCart);
on('closeCheckout', 'click', function () { setClass('checkoutShade', 'show', false); });
on('goCheckout', 'click', function () { if (bagCount() === 0) { showToast('السلة فاضية، اختار طبق الأول.'); return; } closeCart(); setClass('checkoutShade', 'show', true); });
on('checkoutForm', 'submit', function (event) { event.preventDefault(); var data = new FormData(event.target), bag = getBag(), message = 'أوردر جديد من موقع قطمة\n----------------\n';
  for (var i = 0; i < bag.length; i++) { var product = findProduct(bag[i].id); if (product) { message += '• ' + product.name + ' × ' + bag[i].qty + ' = ' + money(product.price * bag[i].qty) + '\n'; } }
  message += '----------------\n' + 'المجموع: ' + money(subtotal()) + '\n' + 'التوصيل: ' + money(DELIVERY_FEE) + '\n' + 'الإجمالي: ' + money(subtotal() + DELIVERY_FEE) + '\n' + 'الاسم: ' + data.get('name') + '\n' + 'الموبايل: ' + data.get('phone') + '\n' + 'العنوان: ' + data.get('address') + '\n';
  if (data.get('notes')) { message += 'ملاحظات: ' + data.get('notes') + '\n'; }
  window.open('https://wa.me/201000000000?text=' + encodeURIComponent(message), '_blank');
  document.getElementById('checkoutFeedback').innerHTML = '<b>شكرًا يا ' + data.get('name') + '!</b><br>طلبك جاهز تبعته على واتساب.';
  saveBag([]); renderProducts(); renderBag(); event.target.reset(); });
/* ---------- التشغيل أول ما الصفحة تفتح ---------- */
setMinDate(); renderProducts(); renderBag(); if (document.getElementById('pageRight')) { showPages(); }
