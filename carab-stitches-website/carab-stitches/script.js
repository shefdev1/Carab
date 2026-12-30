const CONFIG = window.CARAB_CONFIG || {};
const products = [
 {id:"CS001",name:"Two-Pieces Khimar",category:"Khimar",price:30000,description:"A graceful, flowing khimar designed for comfortable everyday coverage.",tag:"BESTSELLER",image:"Images/Two%20Pieces%202.jpg",imageAlt:"Pink flowing khimar set"},
 {id:"CS002",name:"Fadeelah Set",category:"Jilbab",price:50000,description:"A refined two-piece set for a beautifully coordinated look.",tag:"FEATURED",image:"Images/Two%20pieces%203.jpg",imageAlt:"Beige and black two-piece jilbab"},
 {id:"CS003",name:"Premium Linen Abaya",category:"Abaya",price:20000,description:"A relaxed, elegant silhouette with a timeless finish.",tag:"POPULAR",image:"Images/Yellow%20Abaya.jpg",imageAlt:"Golden yellow abaya on a mannequin"},
 {id:"CS004",name:"Single Layer Niqab",category:"Niqab",price:4000,description:"Soft, breathable comfort for your everyday wardrobe.",tag:"ESSENTIAL",image:"Images/Jilbab%201.jpg",imageAlt:"Teal niqab with face veil"},
 {id:"CS005",name:"Everyday Modest Hijab",category:"Hijab",price:5000,description:"An easy-to-style essential with a soft, beautiful drape.",tag:"ESSENTIAL",image:"Images/Small%20Hijabs.jpg",imageAlt:"Selection of colorful hijabs"},
 {id:"CS006",name:"Custom Made Abaya",category:"Abaya",price:50000,description:"An elevated modest look for gatherings and special moments.",tag:"NEW",image:"Images/Jilbab%204.jpg",imageAlt:"Elegant purple and taupe abaya styles"},
 {id:"CS007",name:"Classical Bridals",category:"Bridals",price:250000,description:"A versatile open abaya, made to layer with ease.",tag:"CLASSIC",image:"Images/White%20Wedding%20Gown.jpg",imageAlt:"White embroidered flowing abaya"},
 {id:"CS008",name:"Full Egyptian Jilbab",category:"Jilbab",price:20000,description:"Comfort-led tailoring with a clean, graceful finish.",tag:"POPULAR",image:"Images/Jilbab%206.jpg",imageAlt:"Gray flowing everyday jilbab"}
];
const money = n => "₦" + Number(n).toLocaleString("en-NG");
const readStore = (key, fallback=[]) => {try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}};
let cart = readStore("carabCart"), wishlist = readStore("carabWishlist");
const $ = s => document.querySelector(s);
const productGrid=$("#productGrid"), overlay=$("#overlay"), cartDrawer=$("#cartDrawer"), wishlistDrawer=$("#wishlistDrawer");
function save(){localStorage.setItem("carabCart",JSON.stringify(cart));localStorage.setItem("carabWishlist",JSON.stringify(wishlist));updateCounts()}
function updateCounts(){$("#cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0);$("#wishCount").textContent=wishlist.length}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function productImage(p){return `<img src="${p.image}" alt="${p.name} — ${p.imageAlt}" loading="lazy">`}
function renderProducts(){
 const term=$("#productSearch").value.toLowerCase(), cat=$("#categoryFilter").value;
 const list=products.filter(p=>(cat==="All"||p.category===cat)&&(p.name+" "+p.category+" "+p.description).toLowerCase().includes(term));
 productGrid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-image">${productImage(p)}<button class="wish-btn ${wishlist.includes(p.id)?"saved":""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button></div><div class="product-info"><span class="product-category">${p.category} · ${p.tag}</span><h3>${p.name}</h3><p class="product-desc">${p.description}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">Add to bag +</button></div></div></article>`).join("");
 $("#emptyState").hidden=list.length>0;
}
function showDrawer(drawer){closeDrawers();drawer.classList.add("open");drawer.setAttribute("aria-hidden","false");overlay.classList.add("show");document.body.style.overflow="hidden"}
function closeDrawers(){[cartDrawer,wishlistDrawer].forEach(d=>{d.classList.remove("open");d.setAttribute("aria-hidden","true")});overlay.classList.remove("show");document.body.style.overflow=""}
function renderCart(){
 const box=$("#cartItems");
 if(!cart.length){box.innerHTML='<p class="no-items">Your bag is waiting for something beautiful.</p>'}
 else box.innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id);if(!p)return"";return `<div class="drawer-product"><img class="drawer-thumb" src="${p.image}" alt="" loading="lazy"><div><b>${p.name}</b><small>${money(p.price)} each</small><div class="qty-control"><button data-qty="${p.id}" data-delta="-1">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><button data-remove="${p.id}" aria-label="Remove">×</button></div>`}).join("");
 $("#cartTotal").textContent=money(cart.reduce((s,i)=>s+(products.find(p=>p.id===i.id)?.price||0)*i.qty,0));
}
function renderWishlist(){
 const box=$("#wishlistItems");
 box.innerHTML=wishlist.length?wishlist.map(id=>{const p=products.find(x=>x.id===id);if(!p)return"";return `<div class="drawer-product"><img class="drawer-thumb" src="${p.image}" alt="" loading="lazy"><div><b>${p.name}</b><small>${money(p.price)}</small><button class="add-btn" data-add="${p.id}">Add to bag</button></div><button data-unwish="${p.id}">×</button></div>`}).join(""):'<p class="no-items">Your saved designs will appear here.</p>';
}
function addToCart(id){const found=cart.find(x=>x.id===id);found?found.qty++:cart.push({id,qty:1});save();renderCart();toast("Added to your shopping bag.");}
function openCheckout(){if(!cart.length){toast("Your shopping bag is empty.");return}closeDrawers();$("#orderSummary").innerHTML='<div class="order-summary">'+cart.map(i=>{const p=products.find(x=>x.id===i.id);return `${p.name} × ${i.qty} — ${money(p.price*i.qty)}`}).join("<br>")+`<hr><b>Estimated total: ${money(cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.qty,0))}</b><br><small>Final delivery fee and customisation costs will be confirmed.</small></div>`;$("#orderDialog").showModal()}
function payloadFrom(form,type){const data=Object.fromEntries(new FormData(form).entries());return {...data,formType:type,orderItems:cart.map(i=>({...products.find(p=>p.id===i.id),quantity:i.qty})),orderTotal:cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.qty,0),submittedAt:new Date().toISOString(),source:"Carab Stitches Website"}}
async function sendToSheet(payload,feedback){
 const endpoint=CONFIG.APPS_SCRIPT_URL;
 if(!endpoint||endpoint.includes("PASTE_YOUR")){feedback.textContent="Demo mode: your form is ready, but the Google Apps Script URL has not been configured yet.";return false}
 const isOrder=payload.formType==="ORDER";
 feedback.textContent=isOrder?"Placing your order...":"Sending your consultation request...";
 try{
   const body=new URLSearchParams({payload:JSON.stringify(payload)});
   await fetch(endpoint,{method:"POST",mode:"no-cors",body});
   feedback.textContent=isOrder
     ?"Thank You! Your order has been placed. Our team will contact you to continue with payment."
     :"Thank you! Your consultation request has been submitted. Our team will contact you soon.";
   return true;
 }catch(err){feedback.textContent="We couldn't send this just now. Please try again or contact us on WhatsApp.";return false}
}
productGrid.addEventListener("click",e=>{const add=e.target.closest("[data-add]"),wish=e.target.closest("[data-wish]");if(add)addToCart(add.dataset.add);if(wish){const id=wish.dataset.wish;wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);save();renderProducts();renderWishlist();}});
$("#cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){const i=cart.find(x=>x.id===q.dataset.qty);i.qty+=Number(q.dataset.delta);if(i.qty<=0)cart=cart.filter(x=>x!==i);save();renderCart()}if(r){cart=cart.filter(x=>x.id!==r.dataset.remove);save();renderCart()}});
$("#wishlistItems").addEventListener("click",e=>{const u=e.target.closest("[data-unwish]");if(u){wishlist=wishlist.filter(x=>x!==u.dataset.unwish);save();renderWishlist();renderProducts()}const a=e.target.closest("[data-add]");if(a)addToCart(a.dataset.add)});
$("#cartOpen").onclick=()=>{renderCart();showDrawer(cartDrawer)};$("#wishlistOpen").onclick=()=>{renderWishlist();showDrawer(wishlistDrawer)};overlay.onclick=closeDrawers;document.querySelectorAll("[data-close]").forEach(b=>b.onclick=closeDrawers);
$("#checkoutBtn").onclick=openCheckout;$("#dialogClose").onclick=()=>$("#orderDialog").close();
$("#orderForm").addEventListener("submit",async e=>{e.preventDefault();const feedback=$("#orderFeedback"),payload=payloadFrom(e.currentTarget,"ORDER");const ok=await sendToSheet(payload,feedback);if(ok){cart=[];save();renderCart();e.currentTarget.reset();setTimeout(()=>$("#orderDialog").close(),800)}});
$("#consultationForm").addEventListener("submit",async e=>{e.preventDefault();const feedback=$("#consultFeedback");const ok=await sendToSheet(payloadFrom(e.currentTarget,"STYLE CONSULTATION"),feedback);if(ok)e.currentTarget.reset()});
document.querySelectorAll('input[name="fullName"]').forEach(input=>input.addEventListener("input",()=>{input.value=input.value.replace(/[^\p{L} ]/gu,"")}));
document.querySelectorAll('input[name="phone"]').forEach(input=>input.addEventListener("input",()=>{input.value=input.value.replace(/\D/g,"")}));
$("#productSearch").addEventListener("input",renderProducts);$("#categoryFilter").addEventListener("change",renderProducts);
document.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>{$("#categoryFilter").value=b.dataset.category;renderProducts();$("#shop").scrollIntoView({behavior:"smooth"})}));
const menuToggle=$("#menuToggle"),mainNav=$("#mainNav");
menuToggle.onclick=()=>{const open=mainNav.classList.toggle("open");menuToggle.textContent=open?"×":"☰";menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");menuToggle.setAttribute("aria-expanded",String(open))};
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.textContent="☰";menuToggle.setAttribute("aria-label","Open navigation");menuToggle.setAttribute("aria-expanded","false")}));
$("#searchToggle").onclick=()=>{$("#shop").scrollIntoView({behavior:"smooth"});setTimeout(()=>$("#productSearch").focus(),400)};
const wa=CONFIG.WHATSAPP_NUMBER||"";const waUrl=wa?`https://wa.me/${wa.replace(/\D/g,"")}`:"#";
$("#whatsappFloat").href=waUrl;$("#whatsappFloat").style.opacity=wa?1:.55;
$("#whatsappFooter").href=waUrl;$("#whatsappFooter").style.opacity=wa?1:.55;
$("#phoneFooter").href=wa?`tel:${wa.replace(/\D/g,"")}`:"#";$("#phoneFooter").style.opacity=wa?1:.55;
if(CONFIG.TIKTOK_URL&&$("#tiktokLink"))$("#tiktokLink").href=CONFIG.TIKTOK_URL;
if(CONFIG.BUSINESS_EMAIL){$("#footerContact").textContent=CONFIG.BUSINESS_EMAIL;$("#footerContact").href=`mailto:${CONFIG.BUSINESS_EMAIL}`}
updateCounts();renderProducts();renderCart();
const heroSlides=[
 {src:"Images/Blue%20Wedding%20Gown.jpeg",alt:"Blue wedding gown"},
 {src:"Images/Black%20Jilbab.jpeg",alt:"Black jilbab"},
 {src:"Images/Wine%20Jilbab.jpeg",alt:"Wine Jilbab"}
];
let heroMedia=$("#heroSlide"),heroSlideIndex=0;
function showNextHeroImage(){
 const slide=heroSlides[heroSlideIndex];
 const heroImage=document.createElement("img");
 heroImage.id="heroSlide";
 heroImage.src=slide.src;
 heroImage.alt=slide.alt;
 heroMedia.replaceWith(heroImage);
 heroMedia=heroImage;
 heroSlideIndex++;
 setTimeout(()=>{
  if(heroSlideIndex===heroSlides.length){
   heroSlideIndex=0;
   showHeroVideo();
  }else showNextHeroImage();
 },4000);
}
function showHeroVideo(){
 const video=document.createElement("video");
 video.id="heroSlide";
 video.src="Images/Intro%20Video.mp4";
 video.autoplay=true;
 video.muted=true;
 video.playsInline=true;
 video.setAttribute("aria-label","Intro Video");
 heroMedia.replaceWith(video);
 heroMedia=video;
 setTimeout(showNextHeroImage,6000);
}
setTimeout(showNextHeroImage,6000);
document.getElementById("year").textContent = `© ${new Date().getFullYear()} Carab Stitches. All rights reserved.`;