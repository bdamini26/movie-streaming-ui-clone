console.log("CineStream UI Loaded");

const movies=document.querySelectorAll(".movie-card");

movies.forEach(card=>{

card.addEventListener("mouseenter",()=>{
card.style.boxShadow="0px 0px 20px red";
});

card.addEventListener("mouseleave",()=>{
card.style.boxShadow="none";
});

});