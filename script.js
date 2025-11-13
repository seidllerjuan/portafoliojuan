// Datos de las tecnologías para los carteles "Se Busca"
const tecnologias = [
    {
        nombre: "HTML5",
        icono: "<i class='fab fa-html5'></i>",
        subtitulo: "Estructura Web",
        descripcion: "Maquetación semántica y accesible",
        nivel: "Intermedio",
    },
    {
        nombre: "CSS",
        icono: "<i class='fab fa-css3-alt'></i>",
        subtitulo: "Estilos Avanzados",
        descripcion: "Diseños responsivos y animaciones",
        nivel: "Intermedio",
    },
    {
        nombre: "JavaScript",
        icono: "<i class='fab fa-js-square'></i>",
        subtitulo: "Interactividad",
        descripcion: "Lógica y dinamismo en el frontend",
        nivel: "Intermedio",
    },
    {
        nombre: "Python",
        icono: "<i class='fab fa-python'></i>",
        subtitulo: "Backend & Data",
        descripcion: "Automatización y análisis de datos",
        nivel: "Intermedio",
    },
    {
        nombre: "Git",
        icono: "<i class='fab fa-git-alt'></i>",
        subtitulo: "Control Versiones",
        descripcion: "Gestión de código colaborativo",
        nivel: "Intermedio",
    },
    {
        nombre: "PHP",
        icono: "<i class='fab fa-php'></i>",
        subtitulo: "Backend & Data",
        descripcion: "Módulos y gestión de servidores",
        nivel: "Intermedio",
    }
];

// Variables para el carrusel
let currentPosition = 0;
const cardWidth = 320; // Ancho de cada carta + gap

// Inicializar el carrusel
document.addEventListener('DOMContentLoaded', function() {
    inicializarCarteles();
    configurarCarrusel();
    configurarNavegacion();
    configurarAnimaciones();
});

// Crear los carteles "Se Busca"
function inicializarCarteles() {
    const track = document.getElementById('wantedTrack');
    
    tecnologias.forEach(tech => {
        const card = document.createElement('div');
        card.className = 'wanted-card';
        card.innerHTML = `
            <div class="wanted-header">
                <div class="wanted-title-text">${tech.nombre}</div>
                <div class="wanted-subtitle">${tech.subtitulo}</div>
            </div>
            <div class="wanted-image">
                ${tech.icono}
            </div>
            <div class="wanted-details">
                <p><strong>Habilidad:</strong> ${tech.descripcion}</p>
                <p><strong>Nivel:</strong> ${tech.nivel}</p>
                <p><strong>Especialidad:</strong> Desarrollo Web</p>
            </div>
        `;
        track.appendChild(card);
    });
}

// Configurar el carrusel
function configurarCarrusel() {
    const track = document.getElementById('wantedTrack');
    const cards = document.querySelectorAll('.wanted-card');
    
    // Duplicar carteles para efecto de carrusel infinito
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });
    
    actualizarCarrusel();
}

// Actualizar posición del carrusel
function actualizarCarrusel() {
    const track = document.getElementById('wantedTrack');
    track.style.transform = `translateX(-${currentPosition * cardWidth}px)`;
}

// Configurar controles de navegación
function configurarNavegacion() {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const track = document.getElementById('wantedTrack');
    const cards = document.querySelectorAll('.wanted-card');
    
    prevBtn.addEventListener('click', () => {
        if (currentPosition > 0) {
            currentPosition--;
        } else {
            // Efecto infinito - ir al final
            currentPosition = Math.floor(track.scrollWidth / cardWidth) - 3;
        }
        actualizarCarrusel();
    });
    
    nextBtn.addEventListener('click', () => {
        const maxPosition = Math.floor(track.scrollWidth / cardWidth) - 3;
        
        if (currentPosition < maxPosition) {
            currentPosition++;
        } else {
            // Efecto infinito - volver al inicio
            currentPosition = 0;
        }
        actualizarCarrusel();
    });
    
    // Navegación con teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevBtn.click();
        } else if (e.key === 'ArrowRight') {
            nextBtn.click();
        }
    });
}

// Configurar animaciones y efectos
function configurarAnimaciones() {
    // Animación de la barra de navegación al hacer scroll
    const nav = document.querySelector('.main-nav');
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > header.offsetHeight) {
            nav.style.backgroundColor = 'rgba(30, 18, 12, 0.98)';
            nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.7)';
        } else {
            nav.style.backgroundColor = 'rgba(40, 25, 15, 0.95)';
            nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
        }
    });
    
    // Animación suave para los enlaces de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Efecto de aparición para las secciones
    const sections = document.querySelectorAll('.content-section');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Aplicar estilos iniciales y observar
    sections.forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(section);
    });
    
    // Efecto de hover mejorado para los proyectos
    const projectItems = document.querySelectorAll('.projects-list li');
    
    projectItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // Auto-avance del carrusel cada 5 segundos
    setInterval(() => {
        const nextBtn = document.querySelector('.next-btn');
        nextBtn.click();
    }, 5000);
}