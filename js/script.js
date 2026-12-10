document.addEventListener("DOMContentLoaded", function () {

    const anio = document.getElementById("anioActual");

    if (anio) {
        anio.textContent = new Date().getFullYear();
    }

    const pagina = window.location.pathname.split("/").pop().toLowerCase();

    const rutas = {
        "index.html": "inicio",
        "": "inicio",
        "autos.html": "autos",
        "contactos.html": "contacto",
        "mantenimiento.html": "mantenimiento",
        "montallantas.html": "montallantas",
        "alineacion.html": "alineacion",
        "balanceo.html": "balanceo"
    };

    const activa = rutas[pagina];

    document.querySelectorAll("[data-page]").forEach(function (enlace) {

        if (enlace.dataset.page === activa) {
            enlace.classList.add("active");
            enlace.setAttribute("aria-current", "page");
        }

    });

    const formulario = document.getElementById("formContacto");

    if (formulario) {

        formulario.addEventListener("submit", function (evento) {

            evento.preventDefault();
            evento.stopPropagation();

            formulario.classList.add("was-validated");

            const aviso = document.getElementById("mensajeFormulario");

            if (formulario.checkValidity()) {

                aviso.textContent = "Formulario validado correctamente. Esta demostración no envía el mensaje porque no está conectada a un servidor.";

                aviso.classList.remove("d-none", "alert-danger");
                aviso.classList.add("alert-info");

            } else {

                aviso.textContent = "Revisa los campos marcados antes de continuar.";

                aviso.classList.remove("d-none", "alert-info");
                aviso.classList.add("alert-danger");

            }

        });

    }

});