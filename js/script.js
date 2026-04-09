import { places } from "../data/places.js";
import { stats } from "../data/stats.js";
import { packages } from "../data/packages.js";
import {gallery} from "../data/gallery.js";
import {bookingFeatures} from "../data/booking.js";
import {travelTips,tipsMore} from "../data/travelTips.js"


// places
let html = "";

places.forEach((place) => {
  html += `
  <div class="place-card" >
  <div class="pc-bg" style="background-image: url('${place.image}')"></div>
  <div class="pc-content">
  <span class="pc-tag">${place.type}</span>
  <h3 class="pc-name">${place.name}</h3>
  <p class="pc-dist">📍${place.district}</p>
  <p class="pc-desc">${place.description}</p>
  </div>

  </div>
  `;
});
document.querySelector('.sec-content').innerHTML = html;


//stats

let statsHTML = "";

stats.forEach((stat, index) => {
  statsHTML += `
  <div class="stat">
      <span class="stat-n" data-target="${stat.number}">0</span>
      <span class="stat-l">${stat.label}</span>
    </div>
    `;
  if (index !== stats.length - 1) {
    statsHTML += `<div class="stat-div"></div>`;
  }
});

document.querySelector("#stats-bar").innerHTML = statsHTML;

const counters = document.querySelectorAll('.stat-n');

counters.forEach(counter => {
  let target = counter.dataset.target;
  target = JSON.parse(target);
  let count = 0;
  const updateCount = () => {
    const speed = 50;
    const increment = target / speed;
    if (count < target) {
      count += increment;
      counter.innerText = Math.floor(count);
      setTimeout(updateCount, 30);
    } else {
      counter.innerText = target;
    }
  };
  updateCount();

});


//02-for package page:-


let packageHTML = '';
packages.forEach((pkg) => {

  let includesHTML = '';

  pkg.includes.forEach(item => {
    includesHTML += `<li>${item}</li>`;
  });

  packageHTML += `
  <div class="pkg-card" >
  ${pkg.popular ? `<span class="pkg-pop">Most Popular</span>` : ""}
  <img class="pkg-img" src="${pkg.image}">
  <p class="pkg-days">${pkg.days}</p>
  <h3 class="pkg-name">${pkg.name}</h3>
  <p class="pkg-tagline">${pkg.tagline}</p>
  <ul class="pkg-includes">
  ${includesHTML}
  </ul>

  <div class="pkg-footer">

    <div class="pkg-price">
      <span class="pkg-price-from">Starting from</span>
      <span class="pkg-price-amt">${pkg.price}</span>
      <span class="pkg-price-per">/person</span>
    </div>

    <button class="pkg-btn" onclick="location.href=' #booking'">Book Now</button>
  </div>
  </div>`

});

document.querySelector(".packages-card").innerHTML=packageHTML;

//03-gallery..


function renderGallery(data){
let galleryHTML='';
data.forEach(item=>{


  galleryHTML+=`
  <div class="gallery-card ${item.size}">
  <img src="${item.image}" class="gallery-img">
  <div class="gallery-label">${item.title}</div>
  </div>
  `;
});

document.querySelector('.gallery-grid').innerHTML=galleryHTML;
}

renderGallery(gallery);

const tabs=document.querySelectorAll(".gtab");
tabs.forEach(tab=>{
  tab.addEventListener("click",()=>{
      tabs.forEach(t => t.classList.remove("active"));

    tab.classList.add("active");
    const type=tab.dataset.type;
    if(type==="all"){
      renderGallery(gallery);
    }
    else{
      const filtered=gallery.filter(item=>item.type===type);
      renderGallery(filtered);
    }
    
  });
});

//04-book your trip

let bookingHTML='';

bookingFeatures.forEach(item=>{
  bookingHTML+=`
  <div class="book-feat">
  <span class="book-feat-icon">${item.icon}</span>
  <div>
  <p class="book-feat-t">${item.title}</p>
  <p class="book-feat-s">${item.detail}</p>
  </div>
  </div>
  `
});

document.querySelector('.book-feat-list').innerHTML=bookingHTML;

//after submiting


const form=document.querySelector("#bookingForm");form.addEventListener("submit",(event)=>{

  event.preventDefault();
  form.innerHTML=`
  <div class="form-success">
  <div class="tick">🌿</div>
  <h3>Booking Received!</h3>
  <p>Thank you for choosing Jharkhand Voyage. Our travel expert will contact you within 24 hours to confirm your itinerary and details.</p>
  </div>`
});

//traval-trips
let travelTripsHTML=''
travelTips.forEach(item=>{
  travelTripsHTML+=`
  <div class="tip-card">
  <span class="tip-icon">${item.icon}</span>
  <p class="tip-num">${item.label}</p>
  <h3 class="tip-title">${item.title}</h3>
  <p class="tip-text">${item.subtitle}</p>
  </div>
  `
});

document.querySelector(".tips-grid").innerHTML=travelTripsHTML;


let tipsMoreHTML='';
tipsMore.forEach(item1=>{
  tipsMoreHTML+=`
  <div class="tip-acc">
  <button class="tip-acc-btn js-tip-acc-btn">
  <div class="tip-acc-q">
  <span >${item1.icon}</span>
  <span >${item1.title}</span>
  </div>
  <span class="tip-acc-icon">+</span>
  </button>
  <div class="tip-acc-body">${item1.content}</div>
  </div>
  `
});

document.querySelector(".tips-more").innerHTML=tipsMoreHTML;

const buttons=document.querySelectorAll(".js-tip-acc-btn");
buttons.forEach(button=>{
  button.addEventListener("click",()=>{
    const parent=button.parentElement;

    // close all
    document.querySelectorAll(".tip-acc").forEach(item => {
      if(item !== parent){
        item.classList.remove("opened");
      }
    });
      parent.classList.toggle("opened");
    
    });    
  });







