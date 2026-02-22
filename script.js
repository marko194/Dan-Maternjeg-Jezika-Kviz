import { pitanja1 } from './pitanja1.js';
import { pitanja2 } from './pitanja2.js';
import { pitanja3 } from './pitanja3.js';
//const svaPitanja = [...pitanja1, ...pitanja2, ...pitanja3];
// ===== PROVJERA DUPLIKATA PITANJA =====
/*(function provjeriDuplikate() {

    const vidjena = new Map();
    let imaDuplikata = false;

    svaPitanja.forEach((p, index) => {

        // normalizacija teksta (uklanja razmake i sitne razlike)
        const tekst = p.pitanje
            .trim()
            .replace(/\s+/g, " ")
            .toLowerCase();

        if (vidjena.has(tekst)) {
            console.log("❌ DUPLIKAT PITANJA NAĐEN:");
            console.log("Pitanje:", p.pitanje);
            console.log("Prvi put na indexu:", vidjena.get(tekst));
            console.log("Ponovo na indexu:", index);
            console.log("-----------------------------");
            imaDuplikata = true;
        } else {
            vidjena.set(tekst, index);
        }
    });

    if (!imaDuplikata) {
        console.log("✅ Nema duplikata pitanja.");
    }

})();*/

//console.log("Број елемената у pitanja1:", pitanja1.length);
//console.log("Број елемената у pitanja2:", pitanja2.length);
//console.log("Број елемената у pitanja3:", pitanja3.length);
import { spojnicePitanja } from './pitanjaSpojnice.js';
var spojnice=false;
var kviz=true;
const pocniZaSpojnice = document.getElementById("pocniZaSpojnice");
const temaSpojnice = document.getElementById("TemaZaSpojnice");
const refresh=document.getElementById("refresh");
const menu=document.getElementById("menu");
const meni_traka=document.getElementById("meni_traka");
const pocni = document.getElementById("pocni");
const pitanjeDiv = document.getElementById("pitanje");
const answersDiv = document.querySelector(".answers");
const brojPitanjaDiv = document.getElementById("brojPitanja");
const Kviz=document.getElementById("Kviz");
const Spojnice=document.getElementById("spojnice");
const quiz=document.getElementById("quiz");
const kontejnerZaSpojnice=document.getElementById("kontejnerZaSpojnice");
// Функција за мијешање низа (Fisher-Yates)
function promjesajNiz(niz) {
    const kopija = [...niz];
    for (let i = kopija.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [kopija[i], kopija[j]] = [kopija[j], kopija[i]];
    }
    return kopija;
}




//chatGpt kod za animaciju tacnog odogovora
let animacijaTimer = null;

function animacijaOdgovora(btn, tacno, tacanOdgovor) {
    document.querySelectorAll(".answer-btn").forEach(b => {
        b.disabled = true;

        if (!tacno && b.innerText === tacanOdgovor) {
            b.classList.add("tacan");
        }
    });

    if (tacno) {
        btn.classList.add("tacan");
    } else {
        btn.classList.add("netacan");
    }

    animacijaTimer = setTimeout(() => {
        if (tacno) {
            trenutno++;
            prikaziPitanje();
        } else {
            brojPitanjaDiv.innerText = "Квиз је завршен!";
            pitanjeDiv.innerText = "Нетачан одговор! Изгубили сте.";
            answersDiv.style.display="none";
        }
    }, 3000);
}


let novaPitanja1 = promjesajNiz(pitanja1);
let novaPitanja2 = promjesajNiz(pitanja2);
let novaPitanja3 = promjesajNiz(pitanja3);
let trenutniMod = "kviz"; // default
let trenutno = 0;

function prikaziPitanje()
 {
    let q;
    if (trenutno <= 4) 
    {
        q = novaPitanja1[trenutno]; 
    } 
    else if (trenutno <= 9)
     {
        q = novaPitanja2[trenutno - 5]; 
    } 
    else if (trenutno <= 14) 
    {
        q = novaPitanja3[trenutno - 10]; 
    } 
    else 
        {
        brojPitanjaDiv.innerText = "Квиз је завршен!";
        pitanjeDiv.innerText = "Честитамо, тачно сте одговорили на сва питања!";
        answersDiv.style.display="none";
        pokreniVatromet();
        return;
    }
    pitanjeDiv.innerText = q.pitanje;
    let tezina;
    if (trenutno <= 4) tezina = "Лако";
    else if (trenutno <= 9) tezina = "Средње";
    else tezina = "Тешко";

    brojPitanjaDiv.innerHTML = `Питање: ${trenutno + 1}/15<br>Тежина: ${tezina}`;
    answersDiv.innerHTML = "";
    const odgovoriPomjesani = promjesajNiz(q.odgovori);
    odgovoriPomjesani.forEach(odg => {
        const btn = document.createElement("button");
        btn.className = "answer-btn";
        btn.innerText = odg;

       btn.addEventListener("click", () => {
    if (odg === q.tacan) 
        {
        animacijaOdgovora(btn, true, q.tacan);
    } 
    else 
        {
        animacijaOdgovora(btn, false, q.tacan);
    }
});

        answersDiv.appendChild(btn);
    });
}

function resetujKviz() {
    if (animacijaTimer) {
        clearTimeout(animacijaTimer);
        animacijaTimer = null;
    }
    zaustaviVatromet();
    novaPitanja1 = promjesajNiz(pitanja1);
    novaPitanja2 = promjesajNiz(pitanja2);
    novaPitanja3 = promjesajNiz(pitanja3);

    trenutno = 0;
    trenutniMod = "kviz";
    spojnice = false;
    kviz = true;
    kontejnerZaSpojnice.style.display = "none";
    quiz.style.display = "flex";
    pitanjeDiv.style.display = "flex";
    answersDiv.style.display = "flex";
    brojPitanjaDiv.style.display = "flex";
    pocni.style.display = "flex";
    brojPitanjaDiv.innerHTML = "Питање:0/15<br>Тежина:";
    pitanjeDiv.innerText = " Добродошли у квиз! Одговорите на сва питања тачно. Срећно!";
    answersDiv.innerHTML = "";
    const slova = ["Одговор: А)", "Одговор: Б)", "Одговор: Ц)", "Одговор: Д)"];
    slova.forEach(slovo => {
        const btn = document.createElement("button");
        btn.className = "answer-btn";
        btn.innerText = slovo;
        btn.disabled = true;
        answersDiv.appendChild(btn);
    });
}

function resetujSpojnice() {
    trenutniMod = "spojnice";
    quiz.style.display = "none";
    pitanjeDiv.style.display = "none";
    answersDiv.style.display = "none";
    brojPitanjaDiv.style.display = "none";
    pocni.style.display = "none";
    kontejnerZaSpojnice.style.display = "flex";
    resetujSpojniceIgru();

    pocniZaSpojnice.style.display = "flex";

    temaSpojnice.innerText = "Добродошли у спојнице, повежите одговарајуће парове. Срећно!";
}

pocni.addEventListener("click", () => {
    pocni.style.display = "none"; 
    prikaziPitanje();             
});

menu.addEventListener("click", () => {
    if(meni_traka.style.display == "none")
        
    meni_traka.style.display = "flex";   
else
      meni_traka.style.display = "none";           
});
Spojnice.addEventListener("click", ()=> {
    if(spojnice==false) {
        spojnice=true;
        kviz=false;
        if (animacijaTimer) { clearTimeout(animacijaTimer); animacijaTimer = null; }
        zaustaviVatromet();
        meni_traka.style.display="none";
        resetujSpojnice();
    }
});
Kviz.addEventListener("click", ()=> {
    if(kviz==false) {
        spojnice=false;
        kviz=true;
        zaustaviVatromet();
        meni_traka.style.display="none";
        resetujKviz();
    }
});
refresh.addEventListener("click", () => {

    if (trenutniMod === "kviz") {
        resetujKviz();
    } 
    else if (trenutniMod === "spojnice") {
        resetujSpojnice();
    }

});
kontejnerZaSpojnice.style.display='none';

//spojnice

function pokreniSpojnice() {
    resetujSpojniceIgru();
    igraSpojnicePokrenuta = true;
  pocniZaSpojnice.style.display="none";
    const randomIndex = Math.floor(Math.random() * spojnicePitanja.length);
    const izabranaTema = spojnicePitanja[randomIndex];

    temaSpojnice.innerText = izabranaTema.tema;

    const parovi = izabranaTema.parovi;
 trenutniParovi = parovi;
    let lijevaStrana = promjesajNiz(parovi.map(p => p.lijevo));
    let desnaStrana = promjesajNiz(parovi.map(p => p.desno));

    // 1,3,5,7,9,11,13,15 → LIJEVA
    for (let i = 0; i < 8; i++) {
        document.getElementById(`spojnica-${(i * 2) + 1}`).innerText = lijevaStrana[i];
    }

    // 2,4,6,8,10,12,14,16 → DESNA
    for (let i = 0; i < 8; i++) {
        document.getElementById(`spojnica-${(i * 2) + 2}`).innerText = desnaStrana[i];
    }
   
    napraviMapu(parovi);
aktivirajKlikove();
selektovanoLijevo = null;
stanjePolja = {};
pokusano = 0;
}

// ================= SPOJNICE LOGIKA =================
let trenutniParovi = [];
let selektovanoLijevo = null;
let mapaTacnih = {};      
let stanjePolja = {};     
let pokusano = 0;
const UKUPNO = 8;
let igraSpojnicePokrenuta = false;
function jeLijevo(id) {
    return id % 2 === 1;
}

function resetKlase(el) {
    el.classList.remove("selected", "tacno", "netacno");
}

// priprema mape tacnih odgovora
function napraviMapu(parovi) {
    mapaTacnih = {};
    parovi.forEach(p => {
        mapaTacnih[p.lijevo] = p.desno;
    });
}

function aktivirajKlikove() {

    for (let i = 1; i <= 16; i++) {
        const polje = document.getElementById(`spojnica-${i}`);

        polje.onclick = () => {
              if (!igraSpojnicePokrenuta) return;
            if (polje.classList.contains("zakljucano"))
                return;

            // ===== LIJEVA STRANA =====
            if (jeLijevo(i)) {

                // klik na isto → deselect
                if (selektovanoLijevo === polje) {
                    polje.classList.remove("selected");
                    selektovanoLijevo = null;
                    return;
                }

                
                if (selektovanoLijevo)
                    selektovanoLijevo.classList.remove("selected");

                selektovanoLijevo = polje;
                polje.classList.add("selected");
            }

            // ===== DESNA STRANA =====
            else if (selektovanoLijevo) {

                const lijeviText = selektovanoLijevo.innerText;
                const desniText = polje.innerText;

                pokusano++;

               
                if (mapaTacnih[lijeviText] === desniText) {

                    selektovanoLijevo.classList.add("tacno");
                    polje.classList.add("tacno");

                    selektovanoLijevo.classList.add("zakljucano");
                    polje.classList.add("zakljucano");

                    stanjePolja[lijeviText] = "tacno";
                }
                else {
                    selektovanoLijevo.classList.add("netacno");
                    selektovanoLijevo.classList.add("zakljucano");

                    stanjePolja[lijeviText] = "netacno";
                }

                selektovanoLijevo.classList.remove("selected");
                selektovanoLijevo = null;

               if (pokusano === UKUPNO) {
    setTimeout(prikaziKrajnjeParove, 800);
}
            }
        };
    }
}

function prikaziTacneParove() {

    for (let i = 1; i <= 16; i += 2) {

        const lijevo = document.getElementById(`spojnica-${i}`);
        const lijeviText = lijevo.innerText;
        const tacanDesni = mapaTacnih[lijeviText];

        for (let j = 2; j <= 16; j += 2) {

            const desno = document.getElementById(`spojnica-${j}`);

            if (desno.innerText === tacanDesni) {

                if (stanjePolja[lijeviText] === "tacno") {
                    lijevo.classList.add("tacno");
                    desno.classList.add("tacno");
                } else {
                    lijevo.classList.add("netacno");
                    desno.classList.add("netacno");
                }
            }
        }
    }
}
function prikaziKrajnjeParove() {
    igraSpojnicePokrenuta = false;
    for (let i = 0; i < trenutniParovi.length; i++) {

        const lijevoPolje =
            document.getElementById(`spojnica-${i*2+1}`);

        const desnoPolje =
            document.getElementById(`spojnica-${i*2+2}`);

        const par = trenutniParovi[i];

        lijevoPolje.innerText = par.lijevo;
        desnoPolje.innerText = par.desno;

        lijevoPolje.classList.remove(
            "selected","tacno","netacno"
        );
        desnoPolje.classList.remove(
            "selected","tacno","netacno"
        );

        if (stanjePolja[par.lijevo] === "tacno") {
            lijevoPolje.classList.add("tacno");
            desnoPolje.classList.add("tacno");
        } else {
            lijevoPolje.classList.add("netacno");
            desnoPolje.classList.add("netacno");
        }
    }
    pocniZaSpojnice.style.display='flex';
}

function resetujSpojniceIgru() {
   igraSpojnicePokrenuta = false;
    selektovanoLijevo = null;
    stanjePolja = {};
    pokusano = 0;

    for (let i = 1; i <= 16; i++) {
        const polje = document.getElementById(`spojnica-${i}`);

        polje.classList.remove(
            "selected",
            "tacno",
            "netacno",
            "zakljucano"
        );

        polje.innerText = i;
    }
}

pocniZaSpojnice.addEventListener("click", pokreniSpojnice);

// ================= VATROMET (ChatGPT)=================
let vatrometInterval = null;

function pokreniVatromet() {
    const canvas = document.createElement("canvas");
    canvas.id = "vatrometCanvas";
    canvas.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const cestice = [];
    const boje = ["#ff4444","#ff8800","#ffdd00","#44ff44","#44ddff","#ff44ff","#ffffff","#ffaa00","#00ffcc","#ff0088"];

    class Cestica {
        constructor(x, y, boja) {
            this.x = x; this.y = y; this.boja = boja;
            const ugao = Math.random() * Math.PI * 2;
            const brzina = Math.random() * 7 + 2;
            this.vx = Math.cos(ugao) * brzina;
            this.vy = Math.sin(ugao) * brzina;
            this.zivot = 1.0;
            this.propadanje = Math.random() * 0.018 + 0.01;
            this.velicina = Math.random() * 4 + 2;
            this.trag = [];
        }
        update() {
            this.trag.push({ x: this.x, y: this.y });
            if (this.trag.length > 8) this.trag.shift();
            this.x += this.vx;
            this.y += this.vy;
            this.vy += 0.13;
            this.vx *= 0.98;
            this.zivot -= this.propadanje;
        }
        draw() {
            for (let i = 0; i < this.trag.length; i++) {
                ctx.globalAlpha = (i / this.trag.length) * this.zivot * 0.4;
                ctx.beginPath();
                ctx.arc(this.trag[i].x, this.trag[i].y, this.velicina * 0.5, 0, Math.PI * 2);
                ctx.fillStyle = this.boja;
                ctx.fill();
            }
            ctx.globalAlpha = this.zivot;
            ctx.shadowBlur = 12;
            ctx.shadowColor = this.boja;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.velicina, 0, Math.PI * 2);
            ctx.fillStyle = this.boja;
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.globalAlpha = 1;
        }
    }

    function eksplozija(x, y) {
        const b1 = boje[Math.floor(Math.random() * boje.length)];
        const b2 = boje[Math.floor(Math.random() * boje.length)];
        for (let i = 0; i < 80; i++) cestice.push(new Cestica(x, y, b1));
        for (let i = 0; i < 35; i++) cestice.push(new Cestica(x, y, b2));
    }

    function animiraj() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = cestice.length - 1; i >= 0; i--) {
            cestice[i].update();
            cestice[i].draw();
            if (cestice[i].zivot <= 0) cestice.splice(i, 1);
        }
        requestAnimationFrame(animiraj);
    }
    animiraj();

    let brojEksplozija = 0;
    vatrometInterval = setInterval(() => {
        const x = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
        const y = Math.random() * canvas.height * 0.5 + 60;
        eksplozija(x, y);
        brojEksplozija++;
        if (brojEksplozija >= 14) {
            clearInterval(vatrometInterval);
            vatrometInterval = null;
            setTimeout(() => {
                canvas.style.transition = "opacity 1.5s";
                canvas.style.opacity = "0";
                setTimeout(() => canvas.remove(), 1600);
            }, 1500);
        }
    }, 400);
}

function zaustaviVatromet() {
    if (vatrometInterval) { clearInterval(vatrometInterval); vatrometInterval = null; }
    const canvas = document.getElementById("vatrometCanvas");
    if (canvas) canvas.remove();
}