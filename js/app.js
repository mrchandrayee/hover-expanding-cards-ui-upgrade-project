const premiumCards=document.querySelector("#premiumCards");
const selection=document.querySelector("#selection");
const cards=[...premiumCards.querySelectorAll(".planet-card")];

function selectCard(card){
  cards.forEach(item=>item.classList.toggle("selected",item===card));
  selection.textContent=`Selected planet: ${card.dataset.planet}`;
}
cards.forEach(card=>{
  card.addEventListener("click",()=>selectCard(card));
  card.addEventListener("focus",()=>selectCard(card));
  card.addEventListener("mouseenter",()=>{selection.textContent=`Exploring: ${card.dataset.planet}`;});
});
premiumCards.addEventListener("mouseleave",()=>{
  const selected=premiumCards.querySelector(".selected");
  selection.textContent=selected?`Selected planet: ${selected.dataset.planet}`:"Hover or select a planet to explore";
});
