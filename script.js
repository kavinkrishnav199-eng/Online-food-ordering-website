const foods=[
{id:1,name:"Margherita Pizza",cat:"Pizza",price:249,emoji:"🍕",desc:"Classic cheese pizza with tomato and herbs."},
{id:2,name:"Veg Supreme Pizza",cat:"Pizza",price:299,emoji:"🍕",desc:"Loaded with vegetables and melted cheese."},
{id:3,name:"Classic Veg Burger",cat:"Burger",price:149,emoji:"🍔",desc:"Crispy veggie patty, lettuce and special sauce."},
{id:4,name:"Cheese Burger",cat:"Burger",price:179,emoji:"🍔",desc:"A tasty burger with a slice of cheese."},
{id:5,name:"Masala Dosa",cat:"South Indian",price:90,emoji:"🥞",desc:"Golden dosa with chutney and sambar."},
{id:6,name:"Idli & Sambar",cat:"South Indian",price:60,emoji:"🍘",desc:"Soft idlis with sambar and coconut chutney."},
{id:7,name:"Fresh Lime Juice",cat:"Drinks",price:50,emoji:"🍋",desc:"Refreshing fresh lime drink."},
{id:8,name:"Cold Coffee",cat:"Drinks",price:99,emoji:"🥤",desc:"Chilled coffee with creamy foam."}];
let cart={};const grid=document.getElementById("foodGrid"),panel=document.getElementById("cartPanel"),overlay=document.getElementById("overlay");
function showFoods(cat="All"){grid.innerHTML=foods.filter(f=>cat==="All"||f.cat===cat).map(f=>`<article class="card"><div class="photo">${f.emoji}</div><div class="info"><h3>${f.name}</h3><p>${f.desc}</p><div class="food-bottom"><span class="price">₹${f.price}</span><button class="add" onclick="add(${f.id})">+ Add</button></div></div></article>`).join("")}
function add(id){cart[id]=(cart[id]||0)+1;showCart();toast("Added to cart!")}
function qty(id,n){cart[id]=(cart[id]||0)+n;if(cart[id]<=0)delete cart[id];showCart()}
function showCart(){let count=0,total=0,items=Object.entries(cart);items.forEach(([id,n])=>{let f=foods.find(x=>x.id==id);count+=n;total+=f.price*n});document.getElementById("cartCount").textContent=count;document.getElementById("cartTotal").textContent="₹"+total;document.getElementById("cartItems").innerHTML=items.length?items.map(([id,n])=>{let f=foods.find(x=>x.id==id);return `<div class="cart-row"><span class="emoji">${f.emoji}</span><div class="cart-detail"><strong>${f.name}</strong><small>₹${f.price} each</small></div><div class="qty"><button onclick="qty(${id},-1)">−</button>${n}<button onclick="qty(${id},1)">+</button></div></div>`}).join(""):'<p class="empty">Your cart is empty.</p>'}
function openCart(){panel.classList.add("open");overlay.classList.add("show")}function closeCart(){panel.classList.remove("open");overlay.classList.remove("show")}
function toast(msg){let t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1600)}
document.getElementById("filters").addEventListener("click",e=>{if(e.target.dataset.category){document.querySelectorAll(".filters button").forEach(b=>b.classList.remove("active"));e.target.classList.add("active");showFoods(e.target.dataset.category)}});
document.getElementById("cartButton").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;overlay.onclick=closeCart;
document.getElementById("checkoutButton").onclick=()=>{if(!Object.keys(cart).length){toast("Add an item first.");return}alert("Thank you! Your demo order has been placed. No payment was collected.");cart={};showCart();closeCart()};
showFoods();