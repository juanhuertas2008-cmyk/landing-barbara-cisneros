/**
 * script.js — Landing Page de Bárbara Cisneros
 * Coach de Hogar y Bienestar
 *
 * Funcionalidades:
 * 1. Navegación sticky con sombra al hacer scroll
 * 2. Menú hamburguesa para móvil
 * 3. Acordeón interactivo para la sección FAQ
 * 4. Animaciones de entrada suaves con IntersectionObserver
 * 5. Scroll suave para anclas internas
 * 6. Validación y envío del formulario de contacto
 */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. NAVEGACIÓN STICKY — Sombra al hacer scroll
  // ============================================================
  const nav = document.getElementById('nav-principal');

  const actualizarNav = () => {
    if (window.scrollY > 20) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', actualizarNav, { passive: true });
  actualizarNav(); // Estado inicial


  // ============================================================
  // 2. MENÚ HAMBURGUESA (MÓVIL)
  // ============================================================
  const hamburger = document.getElementById('nav-hamburger');
  const menuMobile = document.getElementById('nav-mobile');

  if (hamburger && menuMobile) {
    hamburger.addEventListener('click', () => {
      const estaAbierto = menuMobile.classList.toggle('abierto');
      hamburger.setAttribute('aria-expanded', estaAbierto);
      hamburger.setAttribute('aria-label', estaAbierto ? 'Cerrar menú' : 'Abrir menú');
    });

    // Cerrar menú al hacer clic en un enlace
    menuMobile.querySelectorAll('a').forEach(enlace => {
      enlace.addEventListener('click', () => {
        menuMobile.classList.remove('abierto');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }


  // ============================================================
  // 3. ACORDEÓN FAQ
  // ============================================================
  const itemsFAQ = document.querySelectorAll('.faq__item');

  itemsFAQ.forEach(item => {
    const boton = item.querySelector('.faq__pregunta');
    const respuesta = item.querySelector('.faq__respuesta');

    if (!boton || !respuesta) return;

    boton.addEventListener('click', () => {
      const estaAbierto = item.classList.contains('abierto');

      // Cerrar todos los demás ítems
      itemsFAQ.forEach(otroItem => {
        if (otroItem !== item) {
          otroItem.classList.remove('abierto');
          otroItem.querySelector('.faq__pregunta')?.setAttribute('aria-expanded', 'false');
        }
      });

      // Alternar el ítem actual
      item.classList.toggle('abierto', !estaAbierto);
      boton.setAttribute('aria-expanded', String(!estaAbierto));
    });
  });


  // ============================================================
  // 4. ANIMACIONES DE ENTRADA (IntersectionObserver)
  // ============================================================
  const elementosAnimados = document.querySelectorAll('.animar-entrada');

  if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach(entrada => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            observador.unobserve(entrada.target); // Solo animar una vez
          }
        });
      },
      {
        threshold: 0.12,       // Activar cuando el 12% del elemento sea visible
        rootMargin: '0px 0px -40px 0px'  // Un poco antes del borde inferior
      }
    );

    elementosAnimados.forEach(el => observador.observe(el));
  } else {
    // Fallback para navegadores sin soporte
    elementosAnimados.forEach(el => el.classList.add('visible'));
  }


  // ============================================================
  // 5. SCROLL SUAVE PARA ANCLAS INTERNAS
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(enlace => {
    enlace.addEventListener('click', (e) => {
      const href = enlace.getAttribute('href');
      if (href === '#') return;

      const destino = document.querySelector(href);
      if (destino) {
        e.preventDefault();
        const altoNav = nav ? nav.offsetHeight : 80;
        const posicion = destino.getBoundingClientRect().top + window.scrollY - altoNav - 20;
        window.scrollTo({ top: posicion, behavior: 'smooth' });
      }
    });
  });


  // ============================================================
  // 6. FORMULARIO DE CONTACTO — Validación y envío
  // ============================================================
  const formulario = document.getElementById('formulario-contacto');
  const estadoExito = document.getElementById('form-exito');
  const btnEnviar = document.getElementById('btn-enviar');

  if (!formulario) return;

  // Función para mostrar error en un campo
  const mostrarError = (campoId, errorId, mensaje) => {
    const campo = document.getElementById(campoId);
    const error = document.getElementById(errorId);
    if (campo) campo.classList.add('error-campo');
    if (error) error.textContent = mensaje;
  };

  // Función para limpiar error de un campo
  const limpiarError = (campoId, errorId) => {
    const campo = document.getElementById(campoId);
    const error = document.getElementById(errorId);
    if (campo) campo.classList.remove('error-campo');
    if (error) error.textContent = '';
  };

  // Limpiar errores al escribir
  ['campo-nombre', 'campo-email', 'campo-mensaje'].forEach(id => {
    const campo = document.getElementById(id);
    if (campo) {
      campo.addEventListener('input', () => {
        const errorId = 'error-' + id.replace('campo-', '');
        limpiarError(id, errorId);
      });
    }
  });

  document.getElementById('campo-privacidad')?.addEventListener('change', () => {
    limpiarError('campo-privacidad', 'error-privacidad');
  });

  // Validación del formulario
  const validarFormulario = () => {
    let valido = true;

    const nombre = document.getElementById('campo-nombre');
    const email = document.getElementById('campo-email');
    const mensaje = document.getElementById('campo-mensaje');
    const privacidad = document.getElementById('campo-privacidad');

    // Nombre
    if (!nombre?.value.trim()) {
      mostrarError('campo-nombre', 'error-nombre', 'Por favor, escribe tu nombre.');
      valido = false;
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email?.value.trim()) {
      mostrarError('campo-email', 'error-email', 'Por favor, escribe tu email.');
      valido = false;
    } else if (!emailRegex.test(email.value.trim())) {
      mostrarError('campo-email', 'error-email', 'Introduce un email válido (ej. tu@email.com).');
      valido = false;
    }

    // Mensaje
    if (!mensaje?.value.trim() || mensaje.value.trim().length < 10) {
      mostrarError('campo-mensaje', 'error-mensaje', 'Por favor, cuéntame algo más (mínimo 10 caracteres).');
      valido = false;
    }

    // Privacidad
    if (!privacidad?.checked) {
      mostrarError('campo-privacidad', 'error-privacidad', 'Debes aceptar la Política de Privacidad para continuar.');
      valido = false;
    }

    return valido;
  };

  // Envío del formulario
  formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validarFormulario()) return;

    // Estado de carga en el botón
    const textoOriginal = btnEnviar.textContent;
    btnEnviar.textContent = 'Enviando…';
    btnEnviar.disabled = true;

    // Simulación de envío (2 segundos)
    // Cuando integres un servicio real (Formspree, EmailJS, etc.),
    // sustituye este bloque por la llamada fetch() correspondiente.
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mostrar estado de éxito
    formulario.hidden = true;
    estadoExito.hidden = false;
    estadoExito.focus();

    // Restaurar botón (por si se quiere volver al formulario)
    btnEnviar.textContent = textoOriginal;
    btnEnviar.disabled = false;
  });

});

