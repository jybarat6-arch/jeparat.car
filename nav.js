// Shared nav + cart + toast logic
let cart = JSON.parse(localStorage.getItem('gpart_cart') || '[]');

function saveCart(){ localStorage.setItem('gpart_cart', JSON.stringify(cart)); }

function getCartCount(){ return cart.reduce((a,i)=>a+i.qty,0); }

function addToCart(id, name, price){
  const idx = cart.findIndex(i=>i.id===id);
  if(idx>-1){ cart[idx].qty++; } else { cart.push({id,name,price,qty:1}); }
  saveCart(); updateCartUI();
  showToast('✓ تمت الإضافة للسلة — '+name);
}

function updateCartUI(){
  document.querySelectorAll('.cart-count').forEach(el=>el.textContent=getCartCount()||'0');
}

function showToast(msg){
  let t=document.getElementById('toast');
  if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t);}
  t.textContent=msg; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2500);
}

function renderNav(active){
  const pages=[
    {href:'index.html',label:'الرئيسية'},
    {href:'products.html',label:'قطع غيار'},
    {href:'brands.html',label:'الماركات'},
    {href:'offers.html',label:'العروض'},
    {href:'track.html',label:'تتبع طلبك'},
    {href:'contact.html',label:'تواصل معنا'},
  ];
  return `
  <nav>
    <a class="nav-logo" href="index.html">
      <div class="logo-icon"><i class="ti ti-settings"></i></div>
      <div class="logo-text">جي<span>بارت</span></div>
    </a>
    <ul class="nav-links">
      ${pages.map(p=>`<li><a href="${p.href}" class="${p.label===active?'active':''}">${p.label}</a></li>`).join('')}
    </ul>
    <div class="nav-actions">
      <input class="nav-search" type="text" placeholder="ابحث عن قطعة غيار..." onkeydown="if(event.key==='Enter')window.location='products.html?q='+this.value">
      <a href="cart.html"><button class="cart-btn"><i class="ti ti-shopping-cart" style="font-size:16px;"></i> السلة <span class="cart-count">${getCartCount()||'0'}</span></button></a>
    </div>
  </nav>`;
}

function renderFooter(){
  return `
  <footer>
    <div class="footer-grid">
      <div class="footer-brand">
        <div style="font-size:22px;font-weight:900;color:#fff;">جي<span style="color:var(--pr);">بارت</span></div>
        <p>متجرك الأول لقطع غيار السيارات الأصلية والبديلة. نوصل لجميع مناطق المملكة بضمان الجودة وأسرع توصيل.</p>
      </div>
      <div class="footer-col"><h4>القطع</h4><ul>
        <li><a href="products.html?cat=engine">محرك وناقل حركة</a></li>
        <li><a href="products.html?cat=electric">كهرباء وإلكترونيات</a></li>
        <li><a href="products.html?cat=suspension">تعليق وتوجيه</a></li>
        <li><a href="products.html?cat=body">هيكل ومقصورة</a></li>
      </ul></div>
      <div class="footer-col"><h4>خدمة العملاء</h4><ul>
        <li><a href="track.html">تتبع الطلب</a></li>
        <li><a href="contact.html">سياسة الإرجاع</a></li>
        <li><a href="contact.html">الضمان</a></li>
        <li><a href="contact.html">الأسئلة الشائعة</a></li>
      </ul></div>
      <div class="footer-col"><h4>تواصل معنا</h4><ul>
        <li><a href="tel:9200001234"><i class="ti ti-phone" style="font-size:13px;vertical-align:-1px;"></i> 920-000-1234</a></li>
        <li><a href="mailto:info@gpart.sa"><i class="ti ti-mail" style="font-size:13px;vertical-align:-1px;"></i> info@gpart.sa</a></li>
        <li><a href="#"><i class="ti ti-brand-whatsapp" style="font-size:13px;vertical-align:-1px;"></i> واتساب</a></li>
      </ul></div>
    </div>
    <div class="footer-bottom">
      <div>© 2026 جيبارت — جميع الحقوق محفوظة</div>
      <div class="footer-links"><a href="#">سياسة الخصوصية</a><a href="#">الشروط والأحكام</a></div>
    </div>
  </footer>`;
}

// products data
const PRODUCTS = [
  {id:'p1',name:'شمعات إشعال بلاتينية',brand:'BOSCH',price:95,oldPrice:130,icon:'🔌',cat:'electric',badge:'new',badgeLabel:'جديد',compat:'تويوتا، نيسان، كيا',stars:5,reviews:142},
  {id:'p2',name:'تيل فرامل أمامية مع بطانة',brand:'BREMBO',price:320,oldPrice:400,icon:'🛑',cat:'brakes',badge:'sale',badgeLabel:'خصم 20%',compat:'BMW سلسلة 3 و5',stars:4,reviews:89},
  {id:'p3',name:'مصابيح LED أمامية H7',brand:'PHILIPS',price:240,oldPrice:null,icon:'💡',cat:'electric',badge:null,badgeLabel:null,compat:'متوافق مع معظم الموديلات',stars:5,reviews:201},
  {id:'p4',name:'بطارية سيارة 70Ah AGM',brand:'VARTA',price:580,oldPrice:650,icon:'🔋',cat:'electric',badge:'top',badgeLabel:'الأكثر مبيعاً',compat:'مرسيدس، أودي، فولكس',stars:5,reviews:317},
  {id:'p5',name:'فلتر زيت أصلي تويوتا',brand:'TOYOTA',price:85,oldPrice:null,icon:'🔧',cat:'engine',badge:null,badgeLabel:null,compat:'تويوتا كامري 2018-2024',stars:5,reviews:540},
  {id:'p6',name:'فلتر هواء عالي الأداء',brand:'K&N',price:145,oldPrice:180,icon:'💨',cat:'engine',badge:'sale',badgeLabel:'خصم 19%',compat:'هوندا، مازدا، سوبارو',stars:4,reviews:73},
  {id:'p7',name:'طقم حزام توقيت كامل',brand:'GATES',price:420,oldPrice:null,icon:'⚙️',cat:'engine',badge:null,badgeLabel:null,compat:'نيسان، هيونداي، كيا',stars:5,reviews:128},
  {id:'p8',name:'كاتم صوت خلفي ستانلس',brand:'WALKER',price:350,oldPrice:430,icon:'🔩',cat:'body',badge:'sale',badgeLabel:'خصم 18%',compat:'فورد، شيفروليه، جي إم سي',stars:4,reviews:44},
];

function renderProductCard(p){
  const badgeColors={new:'background:var(--pr)',sale:'background:var(--gold)',top:'background:var(--blue)'};
  return `
  <div class="product-card card" onclick="window.location='product.html?id=${p.id}'" style="cursor:pointer;overflow:hidden;transition:transform .2s;" onmouseover="this.style.transform='translateY(-3px)'" onmouseout="this.style.transform=''">
    <div style="background:#F0EDE8;height:160px;display:flex;align-items:center;justify-content:center;font-size:54px;position:relative;">
      ${p.icon}
      ${p.badge?`<span style="position:absolute;top:10px;right:10px;${badgeColors[p.badge]};color:#fff;font-size:11px;font-weight:700;padding:3px 8px;border-radius:6px;">${p.badgeLabel}</span>`:''}
    </div>
    <div style="padding:14px;">
      <div style="font-size:11px;color:var(--muted);font-weight:500;margin-bottom:4px;">${p.brand}</div>
      <div style="font-size:14px;font-weight:700;margin-bottom:6px;line-height:1.3;">${p.name}</div>
      <div style="font-size:11px;color:#888;margin-bottom:6px;"><i class="ti ti-car" style="font-size:12px;"></i> ${p.compat}</div>
      <div style="color:var(--gold);font-size:12px;margin-bottom:8px;">${'★'.repeat(p.stars)}${'☆'.repeat(5-p.stars)} <span style="color:var(--muted)">(${p.reviews})</span></div>
      <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--border);padding-top:10px;">
        <div>
          <div style="font-size:18px;font-weight:900;"><span style="font-size:12px;font-weight:600;color:var(--muted);">ر.س</span> ${p.price}</div>
          ${p.oldPrice?`<div style="font-size:12px;color:var(--muted);text-decoration:line-through;">ر.س ${p.oldPrice}</div>`:''}
        </div>
        <button class="btn-pr" style="padding:7px 14px;font-size:12px;" onclick="event.stopPropagation();addToCart('${p.id}','${p.name}',${p.price})">أضف للسلة</button>
      </div>
    </div>
  </div>`;
}
