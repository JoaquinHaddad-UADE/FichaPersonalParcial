
function aplicarTemaGuardado() {
  const temaGuardado = localStorage.getItem('tema');

  if (temaGuardado === 'oscuro') {
    document.body.classList.add('modo-oscuro');
  }
}

function actualizarIconoTema() {
  const btn = document.getElementById('btn-tema');
  if (!btn) return;

  const esOscuro = document.body.classList.contains('modo-oscuro');
  btn.textContent = esOscuro ? '☀' : '☾';
}

function toggleTema() {
  document.body.classList.toggle('modo-oscuro');
  const esOscuro = document.body.classList.contains('modo-oscuro');
  localStorage.setItem('tema', esOscuro ? 'oscuro' : 'claro');
  actualizarIconoTema();
}

function inicializarValidacionFormulario(form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const nombre = document.getElementById('nombre');
    const edad = document.getElementById('edad');
    const email = document.getElementById('email');
    const comentario = document.getElementById('comentario');

    const errorNombre = document.getElementById('error-nombre');
    const errorEdad = document.getElementById('error-edad');
    const errorEmail = document.getElementById('error-email');
    const errorComentario = document.getElementById('error-comentario');

    errorNombre.textContent = '';
    errorEdad.textContent = '';
    errorEmail.textContent = '';
    errorComentario.textContent = '';

    let hayErrores = false;

    if (!nombre.value.trim()) {
      errorNombre.textContent = 'Campo obligatorio';
      hayErrores = true;
    }

    if (!edad.value.trim()) {
      errorEdad.textContent = 'Campo obligatorio';
      hayErrores = true;
    }

    if (!email.value.trim()) {
      errorEmail.textContent = 'Campo obligatorio';
      hayErrores = true;
    }

    if (!comentario.value.trim()) {
      errorComentario.textContent = 'Campo obligatorio';
      hayErrores = true;
    }

    if (!hayErrores) {
      alert('Mensaje enviado correctamente');
      form.reset();
    }
  });
}

document.addEventListener('DOMContentLoaded', function () {
  aplicarTemaGuardado();
  actualizarIconoTema();

  const btnTema = document.getElementById('btn-tema');
  if (btnTema) {
    btnTema.addEventListener('click', toggleTema);
  }

  const form = document.getElementById('form-contacto');
  if (form) {
    inicializarValidacionFormulario(form);
  }
});
