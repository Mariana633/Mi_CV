// =============================
//  SCRIPT PRINCIPAL
// =============================
$(document).ready(function () {

  /* =========================
     SCROLL SUAVE EN EL MENÚ
  ========================== */
  $('.nav-link[href^="#"]').on('click', function (e) {
    e.preventDefault();
    const destino = $(this.getAttribute('href'));
    if (destino.length) {
      $('html, body').animate(
        {
          scrollTop: destino.offset().top - 40
        },
        600
      );
    }
  });

  /* =========================
     LINK ACTIVO SEGÚN SCROLL
  ========================== */
  const $secciones = $('section[id]');
  const $linksMenu = $('.nav-link');

  $(window).on('scroll', function () {
    const scrollPos = $(this).scrollTop() + 100;

    $secciones.each(function () {
      const top = $(this).offset().top;
      const bottom = top + $(this).outerHeight();
      const id = $(this).attr('id');

      if (scrollPos >= top && scrollPos <= bottom) {
        $linksMenu.removeClass('active');
        $linksMenu.filter('[href="#' + id + '"]').addClass('active');
      }
    });
  });

  /* =========================
     FILTROS PORTFOLIO
  ========================== */
  const $filters = $('.portfolio-filters li');
  const $items = $('.portfolio-item');

  $filters.on('click', function () {
    $filters.removeClass('active');
    $(this).addClass('active');

    const category = $(this).data('filter');

    $items.each(function () {
      const $item = $(this);
      if (category === 'all' || $item.hasClass(category)) {
        $item.show();
      } else {
        $item.hide();
      }
    });
  });

  /* =========================
     TOGGLE MODO CLARO/OSCURO
  ========================== */
  $('#themeToggle').on('click', function () {
    const $body = $('body');
    const $icon = $(this).find('span');

    if ($body.hasClass('dark')) {
      // Pasar a modo claro
      $body.removeClass('dark').addClass('light');
      $icon.text('dark_mode');
    } else {
      // Pasar a modo oscuro
      $body.removeClass('light').addClass('dark');
      $icon.text('light_mode');
    }
  });

  /* =========================
     ANIMAR BARRAS DE HABILIDADES
  ========================== */
  let skillsAnimadas = false;

  function animarHabilidades() {
    const $skillsSection = $('.skills-section');
    if (!$skillsSection.length) return;

    const topVentana = $(window).scrollTop();
    const bottomVentana = topVentana + $(window).height();
    const topSkills = $skillsSection.offset().top;

    if (!skillsAnimadas && bottomVentana > topSkills + 100) {
      $('.skill-level').each(function () {
        const $barra = $(this);
        const anchoFinal = $barra.css('width'); // 90%, 75%, etc. (inline)
        $barra.css('width', '0');               // reiniciar
        $barra.animate({ width: anchoFinal }, 800);
      });
      skillsAnimadas = true;
    }
  }

  $(window).on('scroll', animarHabilidades);
  animarHabilidades(); // por si ya está visible al cargar

  /* =========================
     VALIDACIÓN FORMULARIO CONTACTO
  ========================== */
  const $form = $('#contactForm');
  const $nombre = $('#nombre');
  const $apellido = $('#apellido');
  const $email = $('#email');
  const $mensaje = $('#mensaje');

  function validarNombre() {
    const valor = $nombre.val().trim();
    if (valor.length < 2) {
      $nombre.addClass('is-invalid').removeClass('is-valid');
      return false;
    } else {
      $nombre.removeClass('is-invalid').addClass('is-valid');
      return true;
    }
  }

  function validarApellido() {
    const valor = $apellido.val().trim();
    if (valor.length < 2) {
      $apellido.addClass('is-invalid').removeClass('is-valid');
      return false;
    } else {
      $apellido.removeClass('is-invalid').addClass('is-valid');
      return true;
    }
  }

  function validarEmail() {
    const valor = $email.val().trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexEmail.test(valor)) {
      $email.addClass('is-invalid').removeClass('is-valid');
      return false;
    } else {
      $email.removeClass('is-invalid').addClass('is-valid');
      return true;
    }
  }

  function validarMensaje() {
    const valor = $mensaje.val().trim();
    if (valor.length < 10) {
      $mensaje.addClass('is-invalid').removeClass('is-valid');
      return false;
    } else {
      $mensaje.removeClass('is-invalid').addClass('is-valid');
      return true;
    }
  }

  // Validación en tiempo real
  $nombre.on('input blur', validarNombre);
  $apellido.on('input blur', validarApellido);
  $email.on('input blur', validarEmail);
  $mensaje.on('input blur', validarMensaje);

  // Validación al enviar
  $form.on('submit', function (e) {
    e.preventDefault();

    const okNombre = validarNombre();
    const okApellido = validarApellido();
    const okEmail = validarEmail();
    const okMensaje = validarMensaje();

    if (okNombre && okApellido && okEmail && okMensaje) {
      alert('Gracias, tu mensaje ha sido enviado correctamente 😊');

      // Reset valores y estilos
      $form[0].reset();
      $form.find('.is-valid, .is-invalid').removeClass('is-valid is-invalid');
    } else {
      // Scroll al primer error
      const $primerError = $form.find('.is-invalid').first();
      $('html, body').animate(
        {
          scrollTop: $primerError.offset().top - 100
        },
        500
      );
    }
  });

});
