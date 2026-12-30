/* =====================================================
   NOSSO CÉU
   script.js
   ETAPA 3.1
   Canvas + Estrelas + Base do Universo
===================================================== */


const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");


let width;
let height;



function resizeCanvas(){

    width = canvas.width = window.innerWidth;

    height = canvas.height = window.innerHeight;

}


resizeCanvas();


window.addEventListener(
    "resize",
    resizeCanvas
);



/* =====================================================
   CONFIGURAÇÃO
===================================================== */


const stars = [];

const totalStars = 2000;



/* =====================================================
   CLASSE ESTRELA
===================================================== */


class Star{


    constructor(){


        this.x = Math.random() * width;


        this.y = Math.random() * height;


        this.size = Math.random() * 1.8 + .3;


        this.opacity = Math.random();


        this.speed =
        Math.random() * .015 + .003;



        this.direction =
        Math.random() > .5 ? 1 : -1;


    }



    update(){


        this.opacity +=
        this.speed * this.direction;



        if(this.opacity >= 1){


            this.direction = -1;


        }



        if(this.opacity <= .15){


            this.direction = 1;


        }


    }



draw(){

    ctx.save();

    ctx.beginPath();

    ctx.arc(
        this.x,
        this.y,
        this.size,
        0,
        Math.PI * 2
    );


    ctx.fillStyle = 
    `rgba(255,255,255,${this.opacity})`;


    ctx.shadowBlur = this.size * 8;

    ctx.shadowColor = 
    `rgba(255,255,255,${this.opacity})`;


    ctx.fill();


    ctx.restore();

}



}




/* =====================================================
   CRIAR ESTRELAS
===================================================== */


function createStars(){


    stars.length = 0;



    for(let i=0;i<totalStars;i++){


        stars.push(

            new Star()

        );


    }


}


createStars();





/* =====================================================
   FUNDO DO CÉU
===================================================== */


function drawBackground(){


    const gradient =

    ctx.createLinearGradient(

        0,

        0,

        0,

        height

    );



    gradient.addColorStop(
        0,
        "#050b20"
    );


    gradient.addColorStop(
        .5,
        "#030817"
    );


    gradient.addColorStop(
        1,
        "#000000"
    );



    ctx.fillStyle = gradient;



    ctx.fillRect(

        0,

        0,

        width,

        height

    );



}




/* =====================================================
   DESENHAR ESTRELAS
===================================================== */


function drawStars(){


    stars.forEach(star=>{


        star.update();


        star.draw();



    });



}





/* =====================================================
   ANIMAÇÃO PRINCIPAL
===================================================== */


function animate(){


    ctx.clearRect(

        0,

        0,

        width,

        height

    );



    drawBackground();


    drawStars();



    requestAnimationFrame(

        animate

    );


}



animate();

/* =====================================================
   NOSSO CÉU
   script.js
   ETAPA 3.2
   Estrelas das Memórias
===================================================== */


/* =====================================================
   VARIÁVEIS DAS HISTÓRIAS
===================================================== */


let stories = [];

let memoryStars = [];

let discoveredStars = [];



const starsContainer =
document.getElementById("storyCounter");



/* =====================================================
   POSIÇÕES DAS ESTRELAS
===================================================== */


const memoryPositions = [

    {
        x:18,
        y:25
    },

    {
        x:72,
        y:20
    },

    {
        x:30,
        y:55
    },

    {
        x:75,
        y:60
    },

    {
        x:50,
        y:35
    },

    {
        x:25,
        y:75
    },

    {
        x:50,
        y:82
    }

];



/* =====================================================
   CARREGAR HISTÓRIAS
===================================================== */


async function loadStories(){


    try{


        const response =

        await fetch("historias.json");



        stories = await response.json();



        createMemoryStars();



    }


    catch(error){


        console.log(

            "Erro ao carregar histórias:",

            error

        );


    }


}



loadStories();




/* =====================================================
   CRIAR ESTRELAS ESPECIAIS
===================================================== */


function createMemoryStars(){


    const total =
    stories.length;



    document.getElementById(
        "totalStars"
    ).textContent = total;



    stories.forEach(

        (story,index)=>{


            const star = {


                x:
                memoryPositions[index].x
                *
                width
                /
                100,



                y:
                memoryPositions[index].y
                *
                height
                /
                100,



                size:10,



                story:story,



                index:index,



                final:
                index === stories.length-1


            };



            memoryStars.push(star);



        }

    );


}




/* =====================================================
   DESENHAR ESTRELAS DE MEMÓRIA NO CANVAS
===================================================== */


function drawMemoryStars(){


    memoryStars.forEach(star=>{


        ctx.beginPath();



        ctx.arc(

            star.x,

            star.y,

            star.size,

            0,

            Math.PI*2

        );



        if(star.final){


            ctx.fillStyle="#fffb00";



            ctx.shadowBlur=40;


            ctx.shadowColor="#fffb00";



        }


        else{


            ctx.fillStyle="#fffb00";



            ctx.shadowBlur=25;


            ctx.shadowColor="white";


        }




        ctx.fill();



    });


}





/* =====================================================
   ATUALIZAR RESIZE
===================================================== */


window.addEventListener(

"resize",

()=>{


    memoryStars.forEach(

        (star,index)=>{


            star.x =

            memoryPositions[index].x
            *
            width
            /
            100;



            star.y =

            memoryPositions[index].y
            *
            height
            /
            100;


        }

    );


}

);





/* =====================================================
   TOQUE NAS ESTRELAS
===================================================== */


canvas.addEventListener(

"click",

(event)=>{


    const rect =
    canvas.getBoundingClientRect();



    const mouseX =
    event.clientX - rect.left;



    const mouseY =
    event.clientY - rect.top;



    memoryStars.forEach(star=>{


        const distance =

        Math.sqrt(

            (mouseX-star.x)**2 +

            (mouseY-star.y)**2

        );



        if(distance < 35){



            openStory(star);



        }



    });



}

);





/* =====================================================
   CONTADOR
===================================================== */


function updateCounter(){


    document.getElementById(
        "visitedStars"
    ).textContent =
    discoveredStars.length;


}





/* =====================================================
   SOBRESCREVER ANIMAÇÃO
===================================================== */


const oldAnimate =
animate;



animate = function(){


    ctx.clearRect(

        0,

        0,

        width,

        height

    );



    drawBackground();



    drawStars();



    drawMemoryStars();



    requestAnimationFrame(

        animate

    );


};

/* =====================================================
   NOSSO CÉU
   script.js
   ETAPA 3.3
   Histórias + Modal + Animações
===================================================== */


/* =====================================================
   ELEMENTOS DO MODAL
===================================================== */


const storyModal =
document.getElementById("storyModal");


const storyTitle =
document.getElementById("storyTitle");


const storyDate =
document.getElementById("storyDate");


const storyImage =
document.getElementById("storyImage");


const storyDescription =
document.getElementById("storyDescription");


const closeModal =
document.getElementById("closeModal");





/* =====================================================
   ABRIR HISTÓRIA
===================================================== */



function openStory(star){

    const index = star.index;
    const story = star.story;

    /* evitar contar duas vezes */

    if(!discoveredStars.includes(index)){
        discoveredStars.push(index);
        updateCounter();
    }

    createStarExplosion(star.x, star.y);
    createLightRay(star.x, star.y);

    /* identificar a estrela da música */

    if(story.titulo.includes("Nossa música")){

        setTimeout(() => {
            openMusicPlayer();
        }, 700);

        return;
    }

    setTimeout(()=>{

        storyTitle.textContent = story.titulo;
        storyDate.textContent = story.data;
        storyDescription.textContent = story.texto;

        if(story.imagem){
            storyImage.src = story.imagem;
            storyImage.style.display = "block";
        }
        else{
            storyImage.style.display = "none";
        }

        storyModal.classList.add("active");

    },700);

}

/* =====================================================
   FECHAR MODAL
===================================================== */


closeModal.addEventListener(

"click",

()=>{


    storyModal.classList.remove(
        "active"
    );


}


);



storyModal.addEventListener(

"click",

(event)=>{


    if(event.target === storyModal){


        storyModal.classList.remove(
            "active"
        );


    }


}

);






/* =====================================================
   EXPLOSÃO DE ESTRELA
===================================================== */


function createStarExplosion(x,y){



    for(let i=0;i<25;i++){



        const particle =
        document.createElement(
            "div"
        );



        particle.className =
        "sparkle";



        particle.style.left =
        x+"px";



        particle.style.top =
        y+"px";



        particle.style.setProperty(

            "--moveX",

            (Math.random()*200-100)+"px"

        );



        particle.style.setProperty(

            "--moveY",

            (Math.random()*200-100)+"px"

        );



        document.body.appendChild(
            particle
        );



        setTimeout(()=>{


            particle.remove();


        },1000);



    }


}





/* =====================================================
   FEIXE DE LUZ
===================================================== */


function createLightRay(x,y){



    const ray =
    document.createElement(
        "div"
    );



    ray.className =
    "star-ray";



    ray.style.left =
    x+"px";



    ray.style.top =
    y+"px";



    document.body.appendChild(
        ray
    );



    setTimeout(()=>{


        ray.remove();


    },1000);



}







/* =====================================================
   EFEITO DE PULSO NA ESTRELA
===================================================== */


function pulseMemoryStar(star){



    const oldSize =
    star.size;



    star.size = 25;



    setTimeout(()=>{


        star.size =
        oldSize;



    },600);



}






/* =====================================================
   MODAL PELO TECLADO
===================================================== */


document.addEventListener(

"keydown",

(event)=>{


    if(event.key==="Escape"){


        storyModal.classList.remove(
            "active"
        );


    }


}

);

/* =====================================================
   NOSSO CÉU
   script.js
   ETAPA 3.4
   Finalização + Experiência Inicial
===================================================== */


/* =====================================================
   INTRODUÇÃO CINEMATOGRÁFICA
===================================================== */


const welcomeMessages = [




    "Bem-vinda ao nosso céu ✨"

];


const messageText =
document.getElementById("messageText");


const welcome =
document.getElementById("welcome");


let messageIndex = 0;



function showWelcomeMessage(){


    if(messageIndex >= welcomeMessages.length){


        finishWelcome();


        return;


    }



    messageText.style.opacity = 0;



    setTimeout(()=>{


        messageText.textContent =
        welcomeMessages[messageIndex];



        messageText.style.opacity = 1;



        messageIndex++;



        setTimeout(()=>{


            showWelcomeMessage();



        },2500);



    },500);



}



function finishWelcome(){


    welcome.style.opacity = 0;


    setTimeout(()=>{


        welcome.style.display="none";



    },1500);


}



setTimeout(()=>{


    showWelcomeMessage();



},1500);





/* =====================================================
   METEOROS
===================================================== */


function createMeteor(){



    const meteor =
    document.createElement(
        "div"
    );



    meteor.className =
    "meteor";



    meteor.style.left =
    Math.random()*window.innerWidth+"px";



    meteor.style.top =
    Math.random()*300+"px";



    document.body.appendChild(
        meteor
    );



    setTimeout(()=>{


        meteor.remove();


    },1200);



}




setInterval(()=>{


    if(Math.random() > .5){


        createMeteor();


    }



},4000);






/* =====================================================
   ÚLTIMA ESTRELA
===================================================== */


function checkFinalStar(star){



    if(!star.final){

        return;

    }




    if(
        discoveredStars.length
        ===
        stories.length
    ){



        setTimeout(()=>{


            showEnding();



        },1000);



    }



}






/* =====================================================
   FINAL DA HISTÓRIA
===================================================== */


const ending =
document.getElementById(
    "endingScreen"
);



function showEnding(){


    ending.style.display =
    "flex";


    ending.classList.add(
        "fade-in"
    );


}






/* =====================================================
   LUA - EASTER EGG
===================================================== */


let moonClicks = 0;



const moon =
document.getElementById(
    "moon"
);




if(moon){


moon.addEventListener(

"click",

()=>{


    moonClicks++;



    if(moonClicks >= 3){



        createHeartConstellation();



        moonClicks=0;



    }



}

);


}







/* =====================================================
   CONSTELAÇÃO DE CORAÇÃO
===================================================== */


function createHeartConstellation(){



    const heartPoints = [

        [50,30],

        [45,25],

        [40,25],

        [35,30],

        [35,38],

        [50,55],

        [65,38],

        [65,30],

        [60,25],

        [55,25]

    ];





    heartPoints.forEach(point=>{



        const star =
        document.createElement(
            "div"
        );



        star.className =
        "memory-star heart-constellation";



        star.style.left =
        point[0]+"%";



        star.style.top =
        point[1]+"%";



        document.body.appendChild(
            star
        );



    });



}






/* =====================================================
   PLAYER DE MÚSICA (PREPARAÇÃO)
===================================================== */



const music = document.getElementById("backgroundMusic");

const musicExperience = document.getElementById("musicExperience");
const vinylRecord = document.getElementById("vinylRecord");
const musicPlayButton = document.getElementById("musicPlayButton");
const closeMusicPlayer = document.getElementById("closeMusicPlayer");

function openMusicPlayer(){

    musicExperience.classList.add("active");

    music.src = "musica/nocaute.mp3";
    music.load();

    music.play().then(() => {

        vinylRecord.classList.add("playing");
        musicPlayButton.textContent = "⏸ Pausar música";

    }).catch(error => {

        console.log("Erro ao reproduzir música:", error);

        musicPlayButton.textContent = "▶ Tocar música";

    });

}

musicPlayButton.addEventListener("click", () => {

    if(music.paused){

        music.play().then(() => {

            vinylRecord.classList.add("playing");
            musicPlayButton.textContent = "⏸ Pausar música";

        });

    } else {

        music.pause();

        vinylRecord.classList.remove("playing");
        musicPlayButton.textContent = "▶ Tocar música";

    }

});

closeMusicPlayer.addEventListener("click", () => {

    music.pause();
    music.currentTime = 0;

    vinylRecord.classList.remove("playing");

    musicPlayButton.textContent = "▶ Tocar música";

    musicExperience.classList.remove("active");

});

music.addEventListener("ended", () => {

    vinylRecord.classList.remove("playing");
    musicPlayButton.textContent = "▶ Tocar música";

});



/* =====================================================
   FIM DO SCRIPT
===================================================== */

/* ==========================================
   REMOVER LOADER
========================================== */

window.addEventListener("load",()=>{

    const loader = document.getElementById("loader");

    setTimeout(()=>{

        loader.classList.add("fade-out");

        setTimeout(()=>{

            loader.style.display="none";

        },1000);


    },2000);

});