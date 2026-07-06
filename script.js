const razones = [
"Te amo porque tu sonrisa tiene una luz que me desarma y me calma.",
"Te amo porque cuando me escuchas siento un lugar seguro en ti.",
"Te amo porque entiendes lo que siento incluso cuando yo no puedo explicarlo.",
"Te amo porque me inspiras a crecer y ser mejor sin pedírmelo.",
"Te amo porque tu forma de ver el mundo me abre la mente.",
"Te amo porque me das una paz que no encuentro en ningún otro lugar.",
"Te amo porque sabes hacerme reír incluso en mis días difíciles.",
"Te amo porque contigo puedo ser completamente yo.",
"Te amo porque confío en ti de una forma que no me pasa con nadie más.",
"Te amo porque me apoyas en todo lo que quiero lograr.",

"Te amo porque me haces sentir valorado.",
"Te amo porque respetas mis tiempos y mis silencios.",
"Te amo porque me das estabilidad emocional.",
"Te amo porque me haces sentir amado de una forma sincera.",
"Te amo porque me haces sentir importante en tu vida.",
"Te amo porque siempre aprendo algo contigo.",
"Te amo porque me motivas cuando estoy cansado.",
"Te amo porque tus abrazos son mi refugio.",
"Te amo porque cuando me miras siento que me ves de verdad.",
"Te amo porque tu presencia me tranquiliza.",

"Te amo porque me haces sentir suficiente.",
"Te amo porque contigo imagino un futuro.",
"Te amo porque puedo ser vulnerable contigo.",
"Te amo porque me haces sentir protegido.",
"Te amo porque eres leal.",
"Te amo porque tu cariño es genuino.",
"Te amo porque me haces sentir especial.",
"Te amo porque me das energía cuando estoy agotado.",
"Te amo porque contigo todo es posible.",
"Te amo porque me das estabilidad cuando la necesito.",

"Te amo porque me amas sin condiciones.",
"Te amo porque me das razones para sonreír.",
"Te amo porque me eliges.",
"Te amo porque tu ternura me derrite.",
"Te amo porque me impulsas a ser mejor.",
"Te amo porque mi vida es mejor contigo.",
"Te amo porque me regalas momentos inolvidables.",
"Te amo porque me haces sentir amado incluso en mis días malos.",
"Te amo porque me das cariño cuando más lo necesito.",
"Te amo porque contigo el futuro se siente tranquilo.",

"Te amo porque me ayudas a creer en mí.",
"Te amo porque me haces sentir tu prioridad.",
"Te amo porque tu presencia me calma.",
"Te amo porque me haces parte de tu mundo.",
"Te amo porque me haces sentir único.",
"Te amo porque me das fuerza cuando estoy débil.",
"Te amo porque me haces sentir valioso.",
"Te amo porque me das estabilidad emocional.",
"Te amo porque me impulsas cuando quiero rendirme.",
"Te amo porque confías en mí.",

"Te amo porque me haces tu compañero.",
"Te amo porque me das paz mental.",
"Te amo porque me eliges cada día.",
"Te amo porque tu ternura está en los detalles.",
"Te amo porque me haces sentir seguro contigo.",
"Te amo porque me haces creer en el amor verdadero.",
"Te amo porque eres mi compañero de vida.",
"Te amo porque tu cariño es auténtico.",
"Te amo porque me inspiras a crecer.",
"Te amo porque soy importante para ti.",

"Te amo porque me haces creer en la magia del amor.",
"Te amo porque soy parte de tu historia.",
"Te amo porque simplemente te amo.",
"Te amo porque eres mi lugar favorito en el mundo.",
"Te amo porque contigo todo se siente más ligero.",

"Te amo porque cada momento contigo tiene sentido.",
"Te amo porque me haces sentir en paz conmigo mismo.",
"Te amo porque eres mi lugar favorito en el mundo.",
"Te amo porque contigo todo se siente más ligero.",
"Te amo porque simplemente eres tú, y eso me basta.",

"Te amo porque me haces reír incluso cuando no quiero.",
"Te amo porque tu forma de hablar me calma.",
"Te amo porque contigo no necesito fingir nada.",
"Te amo porque me das tranquilidad sin decir nada.",
"Te amo porque contigo el silencio es bonito.",
"Te amo porque me haces sentir que todo va a estar bien.",
"Te amo porque eres mi pensamiento favorito del día.",
"Te amo porque contigo aprendí lo que es amar de verdad.",
"Te amo porque me haces sentir en casa.",
"Te amo porque no me imagino un día sin ti.",

"Te amo porque eres mi paz en medio del caos.",
"Te amo porque tu voz me calma.",
"Te amo porque contigo todo tiene más sentido.",
"Te amo porque me haces sentir acompañado siempre.",
"Te amo porque contigo aprendí a confiar otra vez.",
"Te amo porque me haces sentir visto.",
"Te amo porque contigo no hay miedo.",
"Te amo porque eres mi lugar seguro.",
"Te amo porque contigo la vida es más bonita.",
"Te amo porque eres tú, simplemente tú.",

"Te amo porque me haces mejor persona cada día.",
"Te amo porque contigo los problemas pesan menos.",
"Te amo porque me enseñas a amar sin miedo.",
"Te amo porque me haces sentir elegido.",
"Te amo porque contigo todo es más sencillo.",
"Te amo porque me das motivación cuando la pierdo.",
"Te amo porque tu cariño es constante.",
"Te amo porque me haces sentir paz real.",
"Te amo porque contigo descubrí lo que quiero en la vida.",
"Te amo porque simplemente eres mi persona.",


];

let actual = 0;

const portada = document.getElementById("portada");
const libro = document.getElementById("libro");
const carta = document.getElementById("carta");

const abrir = document.getElementById("abrir");
const next = document.getElementById("next");
const prev = document.getElementById("prev");
const verCarta = document.getElementById("verCarta");

const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");
const progreso = document.getElementById("progreso");
const contador = document.getElementById("contador");

const musica = document.getElementById("musica");

let intensidad = 0.5;

/* actualizar */
function actualizar(){
titulo.textContent = `Razón #${actual+1}`;
texto.textContent = razones[actual];
contador.textContent = `${actual+1} / ${razones.length}`;
progreso.style.width = ((actual+1)/razones.length)*100 + "%";

if(actual === razones.length - 1){
    verCarta.style.display = "inline-block";
  }else{
    verCarta.style.display = "none";
  }
}

/* abrir */
abrir.addEventListener("click", ()=>{
portada.classList.add("oculto");
libro.classList.remove("oculto");
musica.play();
actualizar();
});

/* next prev */
next.onclick = ()=>{ if(actual < razones.length-1){actual++; actualizar();}};
prev.onclick = ()=>{ if(actual > 0){actual--; actualizar();}};

/* carta */
verCarta.onclick = ()=>{
libro.classList.add("oculto");
carta.classList.remove("oculto");
};

/* pétalos */
function petalo(){
const p = document.createElement("div");
p.classList.add("petal");
p.innerText = "🌸";

p.style.left = Math.random()*window.innerWidth+"px";
document.body.appendChild(p);

let y = -20;
let x = parseFloat(p.style.left);
let speed = Math.random()*2+1;

function fall(){
y+=speed;
x+=Math.sin(y/40);

p.style.top = y+"px";
p.style.left = x+"px";

if(y < window.innerHeight){
requestAnimationFrame(fall);
}else p.remove();
}
fall();
}

setInterval(()=>{
if(!musica.paused && Math.random()<0.4) petalo();
},200);