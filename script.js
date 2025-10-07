// ===== MENU TOGGLE =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ===== PELÍCULAS =====
const terrorCarousel = document.getElementById("terrorCarousel");
const carteleraContainer = document.getElementById("carteleraContainer");

const terrorMovies = [
  { 
    title: "Hereditary", 
    img: "img/hereditary.jpg", 
    desc: "Una familia enfrenta una pesadilla heredada cuando descubre que su linaje está ligado a fuerzas demoníacas que la arrastran hacia la locura." 
  },
  { 
    title: "The Exorcist", 
    img: "img/exorcist.jpg", 
    desc: "Una niña poseída por un demonio pone a prueba la fe de dos sacerdotes que arriesgan su vida para salvar su alma." 
  },
  { 
    title: "The Conjuring", 
    img: "img/conjuring.jpg", 
    desc: "Los investigadores paranormales Ed y Lorraine Warren enfrentan una de sus investigaciones más oscuras al ayudar a una familia aterrorizada por una presencia demoníaca." 
  },
  { 
    title: "The Shining", 
    img: "img/shining.jpg", 
    desc: "Un escritor en busca de inspiración acepta cuidar un hotel aislado durante el invierno, pero la soledad y fuerzas sobrenaturales lo llevan a una espiral de locura." 
  },
  { 
    title: "The Ring", 
    img: "img/ring.jpg", 
    desc: "Una periodista descubre una misteriosa cinta de video que condena a muerte a quien la vea siete días después, desatando una carrera contra el tiempo para romper la maldición." 
  },
  { 
    title: "Insidious", 
    img: "img/insidious.jpg", 
    desc: "Una familia intenta rescatar el alma de su hijo atrapada en un oscuro plano espiritual, enfrentando entidades que habitan más allá del sueño." 
  },
  { 
    title: "The Grudge", 
    img: "img/grudge.jpg", 
    desc: "Una casa marcada por una muerte violenta crea una maldición que consume a todo aquel que entre, extendiendo su ira sin fin." 
  },
  { 
    title: "It", 
    img: "img/it.jpg", 
    desc: "Un grupo de niños enfrenta sus peores miedos cuando un ser maligno que toma la forma de un payaso surge para alimentarse del terror en Derry." 
  },
  { 
    title: "A Nightmare on Elm Street", 
    img: "img/elmstreet.jpg", 
    desc: "Un espíritu vengativo, Freddy Krueger, atormenta a los adolescentes de Elm Street en sus sueños, donde el miedo se vuelve letal." 
  },
  { 
    title: "The Texas Chainsaw Massacre", 
    img: "img/texas.jpg", 
    desc: "Un grupo de jóvenes se topa con una familia caníbal en el corazón de Texas, donde el horror tiene el rostro de Leatherface." 
  },
  { 
    title: "Halloween", 
    img: "img/halloween.jpg", 
    desc: "Tras escapar de un hospital psiquiátrico, Michael Myers regresa a su pueblo natal para desatar una ola de asesinatos en la noche de Halloween." 
  },
  { 
    title: "Friday the 13th", 
    img: "img/friday13.jpg", 
    desc: "Un campamento maldito se convierte en escenario de una masacre cuando Jason Voorhees emerge para vengar su trágico pasado." 
  },
  { 
    title: "Psycho", 
    img: "img/psycho.jpg", 
    desc: "En un solitario motel, una joven huésped se convierte en víctima de los oscuros secretos de Norman Bates y su misteriosa 'madre'." 
  },
  { 
    title: "Paranormal Activity", 
    img: "img/paranormal.jpg", 
    desc: "Una pareja comienza a grabar extraños sucesos en su casa, descubriendo que una presencia invisible los acecha cada noche." 
  },
  { 
    title: "Scream", 
    img: "img/scream.jpg", 
    desc: "Un asesino enmascarado acecha a un grupo de adolescentes fanáticos del cine de terror, jugando con las reglas del género en un mortal juego de supervivencia." 
  }
];




const estrenos = [
  { 
    title: "Nosferatu", 
    img: "img/nosferatu.jpg", 
    desc: "Esta película muda es considerada la pionera del cine de terror moderno. La figura inquietante de Nosferatu y su atmósfera sombría dejaron una marca indeleble en la historia del cine y aún genera escalofríos a quienes la ven." 
  },
  { 
    title: "Drácula (Dracula)", 
    img: "img/dracula.jpg", 
    desc: "Esta adaptación sonora del icónico vampiro consolidó el horror gótico en el cine. Con la imponente interpretación de Bela Lugosi, atrapó a las audiencias y se convirtió en un referente del cine de terror." 
  },
  { 
    title: "Frankenstein", 
    img: "img/frankenstein.jpg", 
    desc: "Este clásico de Universal presentó al monstruo creado por el Dr. Frankenstein, combinando ciencia y terror de manera inolvidable. Su impactante maquillaje y atmósfera oscura lo convirtieron en un ícono cultural que aún inspira a cineastas." 
  },
  { 
    title: "Psycho", 
    img: "img/psycho.jpg", 
    desc: "Alfred Hitchcock revolucionó el terror psicológico con esta obra maestra. La tensión constante, el misterioso Norman Bates y la famosa escena de la ducha hicieron que Psycho se convirtiera en un hito que redefinió cómo asustar al público en el cine." 
  }
];




// ===== CARGAR PELÍCULAS =====
function cargarPeliculas(lista, contenedor) {
  lista.forEach(peli => {
    const div = document.createElement("div");
    div.classList.add("pelicula");
    div.innerHTML = `
      <img src="${peli.img}" alt="${peli.title}">
      <h3>${peli.title}</h3>
      <p>${peli.desc}</p>
    `;
    contenedor.appendChild(div);
  });
}

cargarPeliculas(terrorMovies, terrorCarousel);
cargarPeliculas(estrenos, carteleraContainer);

// ===== CARRUSEL AUTOMÁTICO + FLECHAS =====
let index = 0;
const peliculas = terrorCarousel.children;
const total = peliculas.length;
const visible = 4; // cuántas se ven a la vez

function getStep() {
  // Calcula dinámicamente el ancho exacto de una tarjeta + el gap
  const pelicula = peliculas[0];
  if (!pelicula) return 330;
  const style = window.getComputedStyle(terrorCarousel);
  const gap = parseInt(style.gap) || 0;
  return pelicula.offsetWidth + gap;
}

function moverAuto() {
  const step = getStep();
  index++;
  // CAMBIO CLAVE ↓
  if (index >= total) index = 0; 
  terrorCarousel.style.transform = `translateX(-${index * step}px)`;
}

let autoPlay = setInterval(moverAuto, 2500);

// Botones manuales
document.querySelector(".next").addEventListener("click", () => {
  clearInterval(autoPlay);
  index++;
  if (index >= total) index = 0;
  const step = getStep();
  terrorCarousel.style.transform = `translateX(-${index * step}px)`;
  autoPlay = setInterval(moverAuto, 2500);
});

document.querySelector(".prev").addEventListener("click", () => {
  clearInterval(autoPlay);
  index--;
  if (index < 0) index = total - 1;
  const step = getStep();
  terrorCarousel.style.transform = `translateX(-${index * step}px)`;
  autoPlay = setInterval(moverAuto, 2500);
});


/*----------------------------*/
const form = document.getElementById('contactForm');
  const comentariosDiv = document.getElementById('comentarios');

  form.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue

    const nombre = document.getElementById('nombre').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    if(nombre && mensaje){
      // Crear un nuevo comentario
      const comentario = document.createElement('p');
      comentario.innerHTML = `<strong>${nombre}:</strong> ${mensaje}`;
      comentariosDiv.appendChild(comentario);

      // Limpiar los campos
      form.reset();
    }
  });