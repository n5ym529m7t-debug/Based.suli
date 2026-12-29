// Language switcher, routine finder and reviews for Based iq
(function(){
// ADD REAL CUSTOMER REVIEWS HERE, e.g. {name:"Name", text:"What they said"},
var REVIEWS=[
];

// English : [Kurdish (Sorani), Arabic]
var T={
"Your order":["داواکارییەکەت","طلبك"],"Total":["کۆی گشتی","المجموع"],"Name":["ناو","الاسم"],"Phone":["ژمارەی مۆبایل","رقم الهاتف"],"City and address":["شار و ناونیشان","المدينة والعنوان"],
"Send order on Instagram":["داواکارییەکە لە ئینستاگرام بنێرە","أرسل الطلب عبر إنستغرام"],"Your cart is empty.":["سەبەتەکەت بەتاڵە.","سلتك فارغة."],"Price to confirm":["نرخ دواتر دیاری دەکرێت","السعر يؤكد لاحقاً"],
"Add a product first.":["سەرەتا بەرهەمێک زیاد بکە.","أضف منتجاً أولاً."],"Please fill in your name, phone, and address.":["تکایە ناو و ژمارەی مۆبایل و ناونیشانت بنووسە.","يرجى كتابة اسمك ورقم هاتفك وعنوانك."],
"Copy the order below, then open Instagram and send it to us.":["داواکارییەکەی خوارەوە کۆپی بکە، پاشان ئینستاگرام بکەرەوە و بۆمانی بنێرە.","انسخ الطلب أدناه، ثم افتح إنستغرام وأرسله لنا."],
"Order copied. Paste it in the Instagram message and send.":["داواکارییەکە کۆپی کرا. لە نامەی ئینستاگرام دایبنێ و بینێرە.","تم نسخ الطلب. الصقه في رسالة إنستغرام وأرسله."],
"Shop":["فرۆشگا","المتجر"],"About":["دەربارە","من نحن"],"Cart":["سەبەتە","السلة"],
"Let us reward you naturally":["با بە شێوەیەکی سروشتی پاداشتت بکەین","دعنا نكافئك بشكل طبيعي"],
"All":["هەموو","الكل"],"Bundles":["پاکێجەکان","الباقات"],"Hair Care":["چاودێری قژ","العناية بالشعر"],"Hair Styling":["ستایلی قژ","تصفيف الشعر"],"Skin":["پێست","البشرة"],"Body":["جەستە","الجسم"],
"ADD TO CART":["زیادکردن بۆ سەبەتە","أضف إلى السلة"],"Price coming soon":["نرخ بەم زووانە","السعر قريباً"],
"Natural, and nothing extra":["سروشتی، بەبێ هیچ زیادەیەک","طبيعي، بدون أي إضافات"],
"Based iq sells natural care for hair and skin. Pick a product from the shop, or send us a message if you want help choosing.":["Based iq بەرهەمی سروشتی چاودێری قژ و پێست دەفرۆشێت. بەرهەمێک هەڵبژێرە، یان نامەمان بۆ بنێرە ئەگەر یارمەتیت دەوێت.","تبيع Based iq منتجات طبيعية للعناية بالشعر والبشرة. اختر منتجاً من المتجر، أو راسلنا إذا أردت المساعدة في الاختيار."],
"All natural":["هەمووی سروشتییە","طبيعي بالكامل"],
"The perfect curly bundle: Mousse, Gel, Refresh Spray, Cream & Leave-In Conditioner":["پاکێجی تەواوی قژی لوول: مووس، جێڵ، سپرەی، کرێم و لیڤ-ئین","باقة الشعر المجعد المثالية: موس، جل، بخاخ منعش، كريم وبلسم بدون شطف"],
"Gentle & nourishing":["نەرم و خۆراکدەر","لطيف ومغذٍّ"],"Hydrating & revitalizing":["شێدارکەرەوە و زیندووکەرەوە","مرطب ومنشط"],"Boosts shine & softness":["بریقە و نەرمی زیاد دەکات","يعزز اللمعان والنعومة"],
"Instant texture & volume":["قەبارە و پێکهاتەی خێرا","كثافة وملمس فوري"],"Instant fluffy, beachy look":["دیمەنی پڕ و دەریایی","مظهر كثيف كأنك على البحر"],"Matte texture & strong hold":["مات و ڕاگرتنی بەهێز","ملمس مطفي وتثبيت قوي"],"Wet, slicked, shiny looks":["دیمەنی تەڕ و بریقەدار","مظهر رطب ولامع"],
"Curl styling mousse":["مووسی قژی لوول","موس لتصفيف التجعيدات"],"Curl styling gel":["جێڵی قژی لوول","جل لتصفيف التجعيدات"],"Refreshes curls between washes":["لوولەکان تازە دەکاتەوە لە نێوان شۆردندا","ينعش التجعيدات بين الغسلات"],"Curl styling cream":["کرێمی قژی لوول","كريم لتصفيف التجعيدات"],"Leave-in hair conditioner":["نەرمکەرەوەی قژ بەبێ شۆردنەوە","بلسم شعر بدون شطف"],
"Daily skin elixir":["ئیلیکسیری ڕۆژانەی پێست","إكسير يومي للبشرة"],"The ultimate revitalizer":["باشترین زیندووکەرەوە","المنشط الأمثل"],"Instant skin refresh":["تازەکردنەوەی خێرای پێست","انتعاش فوري للبشرة"],"Daily face cleanser":["پاککەرەوەی ڕۆژانەی دەموچاو","غسول يومي للوجه"],"Daily face moisturizer":["شێدارکەرەوەی ڕۆژانەی دەموچاو","مرطب يومي للوجه"],
"Find your routine":["ڕوتینی خۆت بدۆزەرەوە","اكتشف روتينك"],"What do you need help with?":["پێویستت بە یارمەتی چییە؟","بماذا تحتاج المساعدة؟"],"Hair":["قژ","الشعر"],"What is your goal?":["ئامانجت چییە؟","ما هو هدفك؟"],
"Curly hair":["قژی لوول","شعر مجعد"],"Volume and texture":["قەبارە و پێکهاتە","كثافة وملمس"],"Hold and styling":["ڕاگرتن و ستایل","تثبيت وتصفيف"],"Soft and shiny":["نەرم و بریقەدار","ناعم ولامع"],"Daily care":["چاودێری ڕۆژانە","عناية يومية"],"Glow and refresh":["درەوشانەوە و تازەیی","نضارة وانتعاش"],"Under eyes":["ژێر چاو","تحت العينين"],
"Your routine (tap a product)":["ڕوتینەکەت (کلیک لە بەرهەم بکە)","روتينك (اضغط على المنتج)"],"Start again":["دووبارە دەستپێبکە","ابدأ من جديد"],
"Reviews":["بۆچوونی کڕیاران","آراء العملاء"],"No reviews yet. Tried our products? Tell us what you think.":["هێشتا هیچ بۆچوونێک نییە. بەرهەمەکانمانت تاقی کردووەتەوە؟ ڕای خۆت پێمان بڵێ.","لا توجد آراء بعد. جربت منتجاتنا؟ أخبرنا برأيك."],"Send a review":["ڕای خۆت بنێرە","أرسل رأيك"]
};
var lang="en";
try{lang=localStorage.getItem("lang")||"en"}catch(e){}

var css=document.createElement("style");
css.textContent=".xbtn{background:var(--card);border:1px solid var(--line);color:var(--ink);border-radius:999px;padding:.55rem 1rem;font:inherit;cursor:pointer;text-decoration:none;display:inline-block;margin:.25rem}#lang{background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:999px;padding:.4rem;font:inherit}#reviews{padding:2.5rem 0}.rev{background:var(--card);padding:1rem;margin-bottom:.6rem}";
document.head.appendChild(css);

var sel=document.createElement("select");sel.id="lang";sel.setAttribute("aria-label","Language");
sel.innerHTML='<option value="en">EN</option><option value="ku">کوردی</option><option value="ar">عربي</option>';
sel.value=lang;document.querySelector("header nav").appendChild(sel);

function el(tag,text,cls){var e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
var hero=document.getElementById("top"),shop=document.getElementById("shop"),about=document.getElementById("about");
var go=el("button","Find your routine","xbtn");go.type="button";go.style.marginTop="1rem";hero.appendChild(go);

var pop=el("div");pop.id="routine";pop.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:40;display:none;align-items:center;justify-content:center;padding:1rem";
var box=el("div");box.style.cssText="background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:1.25rem;width:100%;max-width:420px;max-height:85%;overflow:auto";
var x=el("button","×","xbtn");x.type="button";x.setAttribute("aria-label","Close");x.style.cssText="display:block;margin-inline-start:auto";
var rt=el("div");box.appendChild(x);box.appendChild(rt);pop.appendChild(box);document.body.appendChild(pop);
function close(){pop.style.display="none"}
go.onclick=function(){start();pop.style.display="flex"};
x.onclick=close;pop.onclick=function(e){if(e.target===pop)close()};
var PLANS={
  "Hair":{
    "Curly hair":["Curl Cream","Curl Gel","Mousse","Leave-In Conditioner","Curl Refresh Spray","Shampoo","Conditioner"],
    "Straight hair":["Texture Powder","Clay","Pomade","Sea Salt Spray","Leave-In Conditioner","Shampoo","Conditioner"]
  },
  "Skin":{
    "Daily care":["Daily Facial Cleanser","Daily Facial Moisturizer"],
    "Glow and refresh":["Multi-Active Skin Elixir","Skin Revival Spray"],
    "Under eyes":["Daily Facial Cleanser","Under Eye Elixir","Daily Facial Moisturizer"]
  }
};

function step(title,items,pick){
  rt.innerHTML="";rt.appendChild(el("h2","Find your routine"));rt.appendChild(el("p",title));
  items.forEach(function(n){var b=el("button",n,"xbtn");b.type="button";b.onclick=function(){pick(n)};rt.appendChild(b)});
}
function start(){step("What do you need help with?",Object.keys(PLANS),function(a){
  step("What is your hair type?",Object.keys(PLANS[a]),function(g){
    step("Your routine (tap a product)",PLANS[a][g],show);
    var r=el("button","Start again","xbtn");r.onclick=start;rt.appendChild(el("br"));rt.appendChild(r);
  });
});}
function show(name){
  close();
  var all=document.querySelector('.tab[data-c="All"]');if(all)all.click();
  var h=[].filter.call(document.querySelectorAll(".card h3"),function(x){return x.textContent===name})[0];
  if(h)h.closest(".card").scrollIntoView({behavior:"smooth",block:"center"});
}
start();

var rv=el("section");rv.id="reviews";rv.appendChild(el("h2","Reviews"));
if(!REVIEWS.length)rv.appendChild(el("p","No reviews yet. Tried our products? Tell us what you think."));
REVIEWS.forEach(function(r){var d=el("div","","rev");d.appendChild(el("p","“"+r.text+"”"));d.appendChild(el("strong",r.name));rv.appendChild(d)});
var send=el("a","Send a review","xbtn");send.href="https://instagram.com/based.iq";rv.appendChild(send);
about.parentNode.insertBefore(rv,about);

var orig=new WeakMap();
function translate(){
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
  while((n=w.nextNode())){
    if(/^(SCRIPT|STYLE|OPTION)$/.test(n.parentNode.nodeName))continue;
    if(!orig.has(n))orig.set(n,n.nodeValue);
    var o=orig.get(n),k=o.trim(),out=o,i=lang==="ku"?0:1,c=k.match(/^Cart \((\d+)\)$/);
    if(lang!=="en"){
      if(c)out=T.Cart[i]+" ("+c[1]+")";
      else if(Object.prototype.hasOwnProperty.call(T,k))out=o.replace(k,T[k][i]);
    }
    if(n.nodeValue!==out)n.nodeValue=out;
  }
  document.documentElement.lang=lang==="ku"?"ckb":lang;
  document.documentElement.dir=lang==="en"?"ltr":"rtl";
}
sel.onchange=function(){lang=sel.value;try{localStorage.setItem("lang",lang)}catch(e){}translate()};
new MutationObserver(translate).observe(document.body,{childList:true,subtree:true});
translate();
})();
