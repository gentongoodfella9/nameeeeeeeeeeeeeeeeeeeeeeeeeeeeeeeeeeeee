const PRODUCTS={
  "17":{name:"iPhone 17",price:95000,image:"assets/iphone-17.jpg",storage:"256 to 512GB",color:"Various",condition:"New",desc:"Premium iPhone with Kenya-wide delivery and support."},
  "16":{name:"iPhone 16",price:80000,image:"assets/iphone-16.jpg",storage:"256GB",color:"Various",condition:"New",desc:"Premium iPhone with Kenya-wide delivery and support."},
  "15":{name:"iPhone 15",price:70000,image:"assets/iphone-15.jpg",storage:"256GB",color:"Various",condition:"New",desc:"Premium iPhone with Kenya-wide delivery and support."},
  "14":{name:"iPhone 14",price:60000,image:"assets/iphone-14.jpg",storage:"128 to 256GB",color:"Various",condition:"New",desc:"Premium iPhone with Kenya-wide delivery and support."},
  "13":{name:"iPhone 13",price:50000,image:"assets/iphone-13.jpg",storage:"128 to 256GB",color:"Various",condition:"New",desc:"Premium iPhone with Kenya-wide delivery and support."},
  "12":{name:"iPhone 12",price:50000,image:"assets/iphone-12.jpg",storage:"128 to 256GB",color:"Various",condition:"New",desc:"Premium iPhone with Kenya-wide delivery and support."},
  "11":{name:"iPhone 11",price:25000,image:"assets/iphone-11.jpg",storage:"128GB",color:"Various",condition:"New",desc:"Premium iPhone with Kenya-wide delivery and support."},
  "10":{name:"iPhone 10",price:15000,image:"assets/iphone-10.jpg",storage:"64GB",color:"Various",condition:"New",desc:"Premium iPhone with Kenya-wide delivery and support."}
};
const KES=n=>"KSh "+Number(n).toLocaleString("en-KE");
function getCart(){try{return JSON.parse(localStorage.getItem("kis_cart")||"[]")}catch(e){return[]}}
function setCart(c){localStorage.setItem("kis_cart",JSON.stringify(c));updateCartCount()}
function updateCartCount(){const c=getCart();const el=document.getElementById("cartCount");if(el)el.textContent=c.reduce((a,x)=>a+x.qty,0)}
function openProduct(id){location.href="product.html?id="+encodeURIComponent(id)}
function addToCart(id,qty=1){
  const c=getCart();
  const found=c.find(x=>x.id===id);
  if(found) found.qty+=qty; else c.push({id,qty});
  setCart(c);
  showAddedNotice(id);
});setCart(c);location.href="checkout.html"}
function renderProduct(){
 const root=document.getElementById("productRoot"); const id=new URLSearchParams(location.search).get("id")||"17"; const p=PRODUCTS[id]||PRODUCTS["17"];
 root.innerHTML=`<div class="product-detail">
 <div class="product-detail-image"><img src="${p.image}" alt="${p.name}"></div>
 <div><span class="eyebrow">IPHONE • KENYA-WIDE DELIVERY</span><h1>${p.name}</h1><p class="muted">${p.desc}</p><div class="big-price">${KES(p.price)}</div>
 <div class="specs"><div class="spec"><b>Storage</b><span>${p.storage}+</span></div><div class="spec"><b>Condition</b><span>${p.condition}</span></div><div class="spec"><b>Colour</b><span>${p.color}</span></div><div class="spec"><b>Delivery</b><span>Kenya-wide</span></div></div>
 <button class="btn btn-orange full" onclick="addToCart('${id}')">Buy Now</button>
 <a class="btn btn-outline" style="width:100%;margin-top:10px;color:#111;border-color:#bbb" href="https://wa.me/254725358095?text=${encodeURIComponent("Hello Kenya iPhone Shop, I want to ask about "+p.name+".")}" target="_blank" rel="noopener">Chat about this iPhone</a>
 <p class="small">Product photos in this starter site are self-contained visual placeholders. Replace them with your own authorized product photos before publishing.</p>
 </div></div>`;
  updateCartCount();
}
function renderCheckout(){
 updateCartCount(); const root=document.getElementById("orderSummary"); const c=getCart(); 
 if(!c.length){root.innerHTML='<div class="empty">Your cart is empty.<br><br><a class="btn btn-orange" href="index.html#iphones">Shop iPhones</a></div>';document.getElementById("total").textContent="KSh 0";return}
 let total=0; root.innerHTML=c.map(x=>{const p=PRODUCTS[x.id];total+=p.price*x.qty;return `<div class="summary-item"><img src="${p.image}" alt="${p.name}"><div><b>${p.name}</b><span>Qty: ${x.qty}</span><span>${KES(p.price)} each</span></div></div>`}).join("");
 document.getElementById("total").textContent=KES(total);
 const form=document.getElementById("orderForm");
 form.addEventListener("submit",e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form).entries());const names=c.map(x=>`${PRODUCTS[x.id].name} x${x.qty}`).join(", ");const msg=`Hello Kenya iPhone Shop, I would like to order ${names}. Name: ${data.name}. Email: ${data.email}. Phone: ${data.phone}. County: ${data.county}. Location: ${data.location}. Notes: ${data.notes||"None"}. Website total: ${KES(total)}. I would like to confirm availability, delivery and any possible discount with you.`;document.getElementById("waOrder").href="https://wa.me/254725358095?text="+encodeURIComponent(msg);document.getElementById("successModal").classList.remove("hidden")});
}
function closeModal(){document.getElementById("successModal").classList.add("hidden")}
document.addEventListener("DOMContentLoaded",updateCartCount);


function initLiveChat(){
  const launcher=document.getElementById("liveChatLauncher");
  const overlay=document.getElementById("liveChatOverlay");
  const close=document.getElementById("liveChatClose");
  const input=document.getElementById("liveChatInput");
  const send=document.getElementById("liveChatSend");
  if(!launcher||!overlay) return;

  launcher.addEventListener("click",()=>overlay.classList.remove("hidden"));
  close?.addEventListener("click",()=>overlay.classList.add("hidden"));
  overlay.addEventListener("click",e=>{if(e.target===overlay) overlay.classList.add("hidden")});

  document.querySelectorAll(".chat-topics button").forEach(btn=>{
    btn.addEventListener("click",()=>{
      input.value=btn.dataset.chat||"Hello Kenya iPhone Shop, I need more details about an iPhone.";
      input.focus();
    });
  });

  send?.addEventListener("click",()=>{
    const message=(input.value||"Hello Kenya iPhone Shop, I need more details about an iPhone.").trim();
    window.open("https://wa.me/254725358095?text="+encodeURIComponent(message)," _blank");
  });

  input?.addEventListener("keydown",e=>{
    if(e.key==="Enter") send.click();
  });
}
document.addEventListener("DOMContentLoaded",initLiveChat);

function showAddedNotice(id){
  const p=PRODUCTS[id];
  const old=document.getElementById("addedNotice");
  if(old) old.remove();
  const n=document.createElement("div");
  n.id="addedNotice";
  n.className="added-notice";
  n.innerHTML="<b>"+p.name+"</b> added to your cart.";
  document.body.appendChild(n);
  setTimeout(()=>n.classList.add("show"),20);
  setTimeout(()=>n.remove(),2200);
}
