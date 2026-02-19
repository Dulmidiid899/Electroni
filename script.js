// ===== DATA =====
let products = [
  {name:"Smart Phone Waaweyn", price:"$350", img:"phone_big.jpg"},
  {name:"Smart Phone Yar", price:"$200", img:"phone_small.jpg"},
  {name:"Headset Wireless", price:"$25", img:"headset.jpg"},
  {name:"USB Cable", price:"$5", img:"cable.jpg"}
];

let electricity = [
  {name:"LED Bulb", price:"$5", img:"led.jpg"},
  {name:"Switch / Damiye", price:"$12", img:"switch.jpg"},
  {name:"Power Adapter", price:"$20", img:"adapter.jpg"},
  {name:"Extension Cord", price:"$15", img:"extension.jpg"},
  {name:"Socket / Outlet", price:"$8", img:"socket.jpg"}
];

let ads = [
  {name:"New LED Lights", img:"ad_led.jpg", desc:"Koronto tayo leh oo guri ah"},
  {name:"Special Discount Electronics", img:"ad_elec.jpg", desc:"Dalbo hadda qiimo jaban"}
];

let supportImg = "support.jpg";

let users = [
  {name:"Abdi", email:"abdi@email.com"},
  {name:"Hodan", email:"hodan@email.com"}
];

// ===== GET ELEMENTS =====
const productGrid = document.getElementById("productGrid");
const electricityGrid = document.getElementById("electricityGrid");
const adsGrid = document.getElementById("adsGrid");
const supportContent = document.querySelector(".support-content");
const userList = document.getElementById("userList");

// ===== RENDER =====
function renderProducts() {
  productGrid.innerHTML = "";
  products.forEach(p => {
    productGrid.innerHTML += `
      <div class="card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price}</p>
        <button onclick="sendEmail('${p.name}')">Dalbo</button>
      </div>
    `;
  });
}

function renderElectricity() {
  electricityGrid.innerHTML = "";
  electricity.forEach(e => {
    electricityGrid.innerHTML += `
      <div class="card">
        <img src="${e.img}" alt="${e.name}">
        <h3>${e.name}</h3>
        <p>${e.price}</p>
        <button onclick="sendEmail('${e.name}')">Dalbo</button>
      </div>
    `;
  });
}

function renderAds() {
  adsGrid.innerHTML = "";
  ads.forEach(a => {
    adsGrid.innerHTML += `
      <div class="card">
        <img src="${a.img}" alt="${a.name}">
        <h3>${a.name}</h3>
        <p>${a.desc}</p>
        <button onclick="sendEmail('${a.name}')">Dalbo</button>
      </div>
    `;
  });
}

function renderSupport() {
  supportContent.innerHTML = `
    <img src="${supportImg}" alt="Support Image" class="support-img">
    <p>Haddii aad u baahan tahay caawimaad, dalab, ama macluumaad, nala soo xiriir. Waxaan diyaar u nahay adeeg 24/7.</p>
    <button onclick="sendEmail('Support')">Call 5050</button>
  `;
}

function renderUsers() {
  userList.innerHTML = "";
  users.forEach(u => {
    userList.innerHTML += `<li>${u.name} — ${u.email}</li>`;
  });
}

// ===== INITIAL RENDER =====
renderProducts();
renderElectricity();
renderAds();
renderSupport();
renderUsers();

// ===== ADD PRODUCT =====
const productForm = document.getElementById("productForm");
productForm.addEventListener("submit", function(e){
  e.preventDefault();
  let name = this[0].value;
  let price = this[1].value;
  let img = this[2].value;
  let category = document.getElementById("productCategory").value;

  const forbidden = ["laptop","desktop","tablet"];
  if(forbidden.some(f => name.toLowerCase().includes(f))){
    alert("Laptop/desktop/tablet lama ogola in lagu daro Electronics!");
    return;
  }

  if(category === "electronics"){
    products.push({name:name, price:"$"+price, img:img});
    renderProducts();
  } else {
    electricity.push({name:name, price:"$"+price, img:img});
    renderElectricity();
  }

  this.reset();
});

// ===== ADD USER =====
const userForm = document.getElementById("userForm");
userForm.addEventListener("submit", function(e){
  e.preventDefault();
  users.push({name:this[0].value, email:this[1].value});
  renderUsers();
  this.reset();
});

// ===== EMAILJS CONFIG =====
emailjs.init("YOUR_EMAILJS_USERID"); // <-- Halkani gali userID kaaga EmailJS

function sendEmail(productName){
  const templateParams = {
    to_email: "cwahaab1@gmail.com",
    product_name: productName,
    message: `Waxaan rabaa inaan dalbado: ${productName}`
  };
  emailjs.send("service_xxx", "template_xxx", templateParams)
    .then(() => alert("Dalabka waa la diray!"), 
          (err) => alert("Wax qalad ah ayaa dhacay: " + err));
}

// ===== MESSAGE FORM =====
const messageForm = document.getElementById("messageForm");
messageForm.addEventListener("submit", function(e){
  e.preventDefault();
  const formData = {
    to_email: "cwahaab1@gmail.com",
    user_name: this.user_name.value,
    user_email: this.user_email.value,
    message: this.message.value
  };
  emailjs.send("service_xxx","template_xxx", formData)
    .then(()=> alert("Fariinta waa la diray! Mahadsanid 👍"),
          (err)=> alert("Wax qalad ah ayaa dhacay: "+err));
  this.reset();
});