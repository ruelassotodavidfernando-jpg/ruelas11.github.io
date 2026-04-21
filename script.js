// sonido hover
const sound = document.getElementById("hoverSound");

document.querySelectorAll(".game-card").forEach(card=>{
card.addEventListener("mouseenter",()=>{
if(sound){
sound.currentTime=0;
sound.play();
}
});
});

// botón comprar
document.querySelectorAll(".buy").forEach(btn=>{
btn.addEventListener("click",()=>{
alert("Compra simulada 🛒");
});
});

// banner automático
const banners=[
"https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png",
"https://upload.wikimedia.org/wikipedia/en/3/32/Spider-Man_2_PS5_cover.jpg",
"https://upload.wikimedia.org/wikipedia/en/0/09/Fortnite_box_art.jpg"
];

let i=0;
setInterval(()=>{
const img=document.getElementById("bannerImg");
if(img){
i=(i+1)%banners.length;
img.src=banners[i];
}
},3000);
