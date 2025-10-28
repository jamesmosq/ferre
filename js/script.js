// ============================================
// FERRETERÍA INDUSTRIAL - JAVASCRIPT
// ============================================

// ===== ESPERAR A QUE EL DOM ESTÉ CARGADO =====
document.addEventListener('DOMContentLoaded', function() {

    // ===== NAVEGACIÓN STICKY =====
    const header = document.getElementById('encabezado');
    const headerOffset = header.offsetTop;

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > headerOffset) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // ===== BOTÓN VOLVER ARRIBA =====
    const botonVolverArriba = document.getElementById('volverArriba');

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            botonVolverArriba.classList.add('visible');
        } else {
            botonVolverArriba.classList.remove('visible');
        }
    });

    botonVolverArriba.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ===== MENÚ HAMBURGUESA (MÓVIL) =====
    const menuToggle = document.getElementById('menuToggle');
    const menuPrincipal = document.getElementById('menuPrincipal');

    menuToggle.addEventListener('click', function() {
        menuPrincipal.classList.toggle('activo');
        this.classList.toggle('activo');
    });

    // Cerrar menú al hacer click en un enlace
    const enlacesMenu = document.querySelectorAll('.enlace-menu');
    enlacesMenu.forEach(function(enlace) {
        enlace.addEventListener('click', function() {
            menuPrincipal.classList.remove('activo');
            menuToggle.classList.remove('activo');
        });
    });

    // ===== NAVEGACIÓN ACTIVA =====
    const secciones = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', function() {
        let current = '';

        secciones.forEach(function(seccion) {
            const seccionTop = seccion.offsetTop;
            const seccionHeight = seccion.clientHeight;

            if (window.pageYOffset >= seccionTop - 200) {
                current = seccion.getAttribute('id');
            }
        });

        enlacesMenu.forEach(function(enlace) {
            enlace.classList.remove('activo');
            if (enlace.getAttribute('href').substring(1) === current) {
                enlace.classList.add('activo');
            }
        });
    });

    // ===== GALERÍA MODAL =====
    const itemsGaleria = document.querySelectorAll('.item-galeria');
    const modal = document.getElementById('modalGaleria');
    const imagenModal = document.getElementById('imagenModal');
    const botonCerrar = document.getElementById('cerrarModal');

    itemsGaleria.forEach(function(item) {
        item.addEventListener('click', function() {
            const imagen = this.querySelector('.imagen-galeria');
            imagenModal.src = imagen.src;
            imagenModal.alt = imagen.alt;
            modal.classList.add('activo');
            document.body.style.overflow = 'hidden'; // Prevenir scroll
        });
    });

    // Cerrar modal
    function cerrarModal() {
        modal.classList.remove('activo');
        document.body.style.overflow = 'auto';
    }

    botonCerrar.addEventListener('click', cerrarModal);

    // Cerrar modal al hacer click fuera de la imagen
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            cerrarModal();
        }
    });

    // Cerrar modal con tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('activo')) {
            cerrarModal();
        }
    });

    // ===== FORMULARIO DE CONTACTO =====
    const formulario = document.getElementById('formularioContacto');
    const mensajeExito = document.getElementById('mensajeExito');

    formulario.addEventListener('submit', function(e) {
        e.preventDefault();

        // Obtener valores
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();

        // Limpiar errores previos
        document.getElementById('errorNombre').textContent = '';
        document.getElementById('errorEmail').textContent = '';
        document.getElementById('errorMensaje').textContent = '';

        // Validar
        let valido = true;

        if (nombre === '') {
            document.getElementById('errorNombre').textContent = 'Por favor ingresa tu nombre';
            valido = false;
        }

        if (email === '') {
            document.getElementById('errorEmail').textContent = 'Por favor ingresa tu email';
            valido = false;
        } else if (!validarEmail(email)) {
            document.getElementById('errorEmail').textContent = 'Por favor ingresa un email válido';
            valido = false;
        }

        if (mensaje === '') {
            document.getElementById('errorMensaje').textContent = 'Por favor ingresa un mensaje';
            valido = false;
        }

        // Si es válido, mostrar mensaje de éxito
        if (valido) {
            mensajeExito.classList.add('visible');
            formulario.reset();

            // Ocultar mensaje después de 5 segundos
            setTimeout(function() {
                mensajeExito.classList.remove('visible');
            }, 5000);
        }
    });

    // Función para validar email
    function validarEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // ===== ANIMACIÓN AL HACER SCROLL =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Elementos a animar
    const tarjetasProducto = document.querySelectorAll('.tarjeta-producto');
    const tarjetas = document.querySelectorAll('.tarjeta');
    const testimonios = document.querySelectorAll('.testimonio');
    const itemsValor = document.querySelectorAll('.item-valor');

    // Aplicar estilo inicial y observar
    [...tarjetasProducto, ...tarjetas, ...testimonios, ...itemsValor].forEach(function(elemento) {
        elemento.style.opacity = '0';
        elemento.style.transform = 'translateY(30px)';
        elemento.style.transition = 'all 0.6s ease';
        observer.observe(elemento);
    });

    // ===== SMOOTH SCROLL PARA ENLACES INTERNOS =====
    enlacesMenu.forEach(function(enlace) {
        enlace.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== PREVENIR COMPORTAMIENTO POR DEFECTO EN ENLACES VACÍOS =====
    const enlacesSociales = document.querySelectorAll('.enlace-social');
    const enlacesFooter = document.querySelectorAll('.enlace-footer');

    [...enlacesSociales, ...enlacesFooter].forEach(function(enlace) {
        if (enlace.getAttribute('href') === '#') {
            enlace.addEventListener('click', function(e) {
                e.preventDefault();
            });
        }
    });

    // ===== EFECTOS ADICIONALES =====

    // Efecto parallax en el banner
    window.addEventListener('scroll', function() {
        const banner = document.querySelector('.banner-principal');
        if (banner) {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;
            banner.style.backgroundPositionY = parallax + 'px';
        }
    });

    // Contador de caracteres en textarea (opcional)
    const textarea = document.getElementById('mensaje');
    if (textarea) {
        textarea.addEventListener('input', function() {
            const caracteresActuales = this.value.length;
            const maxCaracteres = 500;

            if (caracteresActuales > maxCaracteres) {
                this.value = this.value.substring(0, maxCaracteres);
            }
        });
    }

    // ===== LAZY LOADING PARA IMÁGENES =====
    const imagenes = document.querySelectorAll('img[data-src]');

    const imagenObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imagenObserver.unobserve(img);
            }
        });
    });

    imagenes.forEach(function(img) {
        imagenObserver.observe(img);
    });

    // ===== PERFORMANCE: DEBOUNCE PARA SCROLL =====
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }

        scrollTimeout = window.requestAnimationFrame(function() {
            // Aquí podrían ir operaciones optimizadas de scroll
        });
    });

    // ===== CONSOLE LOG PARA DESARROLLO =====
    console.log('Ferretería Industrial - JavaScript cargado correctamente');
    console.log('Versión: 2.0 - Sin Metodología BEM');
});
