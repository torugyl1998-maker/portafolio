// Navegación móvil
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer click en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Cambiar navbar al hacer scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(10, 31, 68, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(10, 31, 68, 0.05)';
    }
});

// Datos de productos con rutas de carpetas correctas - SOLO 4 ESTILOS
const productData = {
    belleza: {
        title: 'Belleza y Bienestar',
        description: 'Uniformes elegantes y funcionales para spas, peluquerías, centros de estética y wellness',
        message: 'Hola, me interesa cotizar uniformes de Belleza y Bienestar',
        folder: 'Belleza-y-Bienestar',
        styles: [
            { name: 'Línea Ejecutiva', desc: 'Look profesional para gerentes', img: 'Linea-Ejecutiva.png' },
            { name: 'Scrub Bicolor', desc: 'Azul marino y turquesa', img: 'Scrub-Bicolor.png' },
            { name: 'Scrub Geométrico', desc: 'Patrón exclusivo triángulos', img: 'Scrub-Geometrico.png' },
            { name: 'Uniforme Turquesa', desc: 'Color sólido elegante', img: 'Uniforme-Turquesa.png' }
        ]
    },
    salud: {
        title: 'Salud y Laboratorios',
        description: 'Confecciones médicas con tecnología antibacterial, fluidos repelentes y máximo confort',
        message: 'Hola, me interesa cotizar uniformes de Salud y Laboratorios',
        folder: 'Salud-y-Laboratorios',
        styles: [
            { name: 'Scrub Básico', desc: 'Confort diario hospitalario', img: 'Scrub-Basico.png' },
            { name: 'Scrub Estampado', desc: 'Patrón geométrico', img: 'Scrub-Estampado.png' },
            { name: 'Uniforme Completo', desc: 'Top y pantalón coordinado', img: 'Uniforme-Completo.png' },
            { name: 'Línea Laboratorio', desc: 'Resistente a químicos', img: 'Linea-Laboratorio.png' }
        ]
    },
    gastronomia: {
        title: 'Restaurantes y Gastronomía',
        description: 'Chaquetas de chef, delantales y uniformes de meseros con diseño profesional',
        message: 'Hola, me interesa cotizar uniformes de Restaurantes y Gastronomía',
        folder: 'Restaurantes-Gastronomia',
        styles: [
            { name: 'Chaqueta Blanca', desc: 'Clásica con turquesa', img: 'Chaqueta-Blanca.png' },
            { name: 'Chaqueta Azul', desc: 'Diseño moderno', img: 'Chaqueta-Azul.png' },
            { name: 'Delantal Profesional', desc: 'Peto y bolsillos', img: 'Delantal.png' },
            { name: 'Camisa Servicio', desc: 'Para meseros', img: 'Camisa-Servicio.png' }
        ]
    },
    hoteleria: {
        title: 'Hotelería',
        description: 'Elegancia y funcionalidad para recepción, housekeeping, concierge y servicios',
        message: 'Hola, me interesa cotizar uniformes de Hotelería',
        folder: 'Hoteleria',
        styles: [
            { name: 'Ejecutiva Mujer', desc: 'Blazer y falda', img: 'Ejecutiva-Mujer.png' },
            { name: 'Ejecutivo Hombre', desc: 'Traje formal', img: 'Ejecutivo-Hombre.png' },
            { name: 'Recepción', desc: 'Primera impresión lujo', img: 'Recepcion.png' },
            { name: 'Housekeeping', desc: 'Práctico y elegante', img: 'Housekeeping.png' }
        ]
    },
    corporativo: {
        title: 'Servicios Corporativos',
        description: 'Trajes ejecutivos, camisas y dotaciones que proyectan profesionalismo',
        message: 'Hola, me interesa cotizar uniformes Corporativos',
        folder: 'Servicios-Corporativos',
        styles: [
            { name: 'Traje Ejecutivo', desc: 'Formal con corbata', img: 'Traje-Ejecutivo.png' },
            { name: 'Chaleco', desc: 'Diseño geométrico', img: 'Chaleco.png' },
            { name: 'Camisa Polo', desc: 'Casual profesional', img: 'Polo.png' },
            { name: 'Recepcionista', desc: 'Elegancia funcional', img: 'Recepcionista.png' }
        ]
    },
    educacion: {
        title: 'Educación',
        description: 'Uniformes escolares duraderos y dotaciones para personal administrativo',
        message: 'Hola, me interesa cotizar uniformes de Educación',
        folder: 'Educacion',
        styles: [
            { name: 'Administrativo', desc: 'Autoridad y profesionalismo', img: 'Administrativo.png' },
            { name: 'Profesores', desc: 'Cómodo jornada escolar', img: 'Profesores.png' },
            { name: 'Coordinadores', desc: 'Distinguido funcional', img: 'Coordinadores.png' },
            { name: 'Personal Apoyo', desc: 'Resistente práctico', img: 'Personal-Apoyo.png' }
        ]
    }
};

// Función para abrir modal
function openModal(category) {
    const modal = document.getElementById('productModal');
    const data = productData[category];
    
    if (!data) return;
    
    // Actualizar contenido
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDescription').textContent = data.description;
    
    // Actualizar botón de WhatsApp
    const whatsappBtn = document.getElementById('modalCotizarBtn');
    whatsappBtn.href = `https://wa.me/573219149370?text=${encodeURIComponent(data.message)}`;
    
    // Generar galería con rutas correctas
    const gallery = document.getElementById('modalGallery');
    gallery.innerHTML = '';
    
    data.styles.forEach((style, index) => {
        const styleItem = document.createElement('div');
        styleItem.className = 'style-item';
        styleItem.style.animationDelay = `${index * 0.1}s`;
        
        const imagePath = `images/${data.folder}/${style.img}`;
        
        styleItem.innerHTML = `
            <div class="style-image-container">
                <img src="${imagePath}" alt="${style.name}" onerror="this.onerror=null; this.style.display='none'; this.parentElement.querySelector('.placeholder-icon').style.display='flex';">
                <div class="placeholder-icon" style="display: none;">
                    <i class="fas fa-tshirt"></i>
                </div>
            </div>
            <div class="style-info">
                <h4>${style.name}</h4>
                <p>${style.desc}</p>
            </div>
        `;
        gallery.appendChild(styleItem);
    });
    
    // Mostrar modal
    modal.classList.add('active');
    document.body.classList.add('modal-open');
    
    // Animación de entrada para items
    setTimeout(() => {
        document.querySelectorAll('.style-item').forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = 'all 0.5s ease';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 100);
}

// Función para cerrar modal
function closeModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

// Cerrar modal al hacer click fuera
document.getElementById('productModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        closeModal();
    }
});

// Cerrar modal con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Filtrado de productos
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        productCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Animación de entrada para elementos al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .feature, .about-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Efecto parallax sutil en el hero
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

console.log('Confecciones Ibáñez Grimaldo - Sitio web cargado correctamente');