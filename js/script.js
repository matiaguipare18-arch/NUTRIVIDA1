// Visor dinámico de recetas (receta.html)
const recetas = {
    1: {
        nombre: "Ensalada César Saludable",
        imagen: "img/receta1.svg",
        descripcion: "Ensalada ligera con pollo, lechuga romana y aderezo bajo en grasa.",
        ingredientes: ["Pechuga de pollo", "Lechuga romana", "Queso parmesano", "Pan integral tostado", "Aderezo César ligero"],
        preparacion: "Cocina el pollo a la plancha, córtalo en tiras y mézclalo con la lechuga, el queso y el pan. Agrega el aderezo al momento de servir.",
        nutricion: { calorias: "320 kcal", proteinas: "28.5 g", carbohidratos: "18.2 g", grasas: "14.3 g" }
    },
    2: {
        nombre: "Avena con Frutas",
        imagen: "img/receta2.svg",
        descripcion: "Desayuno energético con avena cocida y fruta fresca.",
        ingredientes: ["Avena en hojuelas", "Leche o bebida vegetal", "Plátano", "Fresas", "Canela"],
        preparacion: "Cocina la avena con la leche a fuego bajo hasta que espese. Sirve con la fruta picada y espolvorea canela.",
        nutricion: { calorias: "280 kcal", proteinas: "9.5 g", carbohidratos: "45.6 g", grasas: "7.8 g" }
    },
    3: {
        nombre: "Pollo a la Plancha",
        imagen: "img/receta3.svg",
        descripcion: "Plato alto en proteína con verduras salteadas.",
        ingredientes: ["Pechuga de pollo", "Brócoli", "Zanahoria", "Aceite de oliva", "Limón, sal y pimienta"],
        preparacion: "Sazona el pollo con limón, sal y pimienta y cocínalo en la plancha. Saltea las verduras con un poco de aceite y sirve juntos.",
        nutricion: { calorias: "350 kcal", proteinas: "42 g", carbohidratos: "12.5 g", grasas: "13.2 g" }
    }
};

function mostrarReceta(id) {
    const receta = recetas[id];
    const contenedor = document.getElementById("recetaSeleccionada");
    if (!receta || !contenedor) {
        return;
    }

    const ingredientes = receta.ingredientes.map(function (item) {
        return "<li>" + item + "</li>";
    }).join("");

    contenedor.classList.remove("nueva");
    void contenedor.offsetWidth;          // reinicia la animación CSS
    contenedor.classList.add("nueva");

    contenedor.innerHTML =
        "<h3>" + receta.nombre + "</h3>" +
        '<img src="' + receta.imagen + '" alt="' + receta.nombre + '" width="480" height="300">' +
        "<p>" + receta.descripcion + "</p>" +
        "<h4>Ingredientes</h4><ul>" + ingredientes + "</ul>" +
        "<h4>Preparación</h4><p>" + receta.preparacion + "</p>" +
        '<div class="informacion-nutricional">' +
        "<table><thead><tr><th>Calorías</th><th>Proteínas</th><th>Carbohidratos</th><th>Grasas</th></tr></thead>" +
        "<tbody><tr><td>" + receta.nutricion.calorias + "</td><td>" + receta.nutricion.proteinas +
        "</td><td>" + receta.nutricion.carbohidratos + "</td><td>" + receta.nutricion.grasas + "</td></tr></tbody></table>" +
        "</div>";
}

const parametros = new URLSearchParams(window.location.search);
const idRecetaUrl = parametros.get("id");

if (idRecetaUrl) {
    mostrarReceta(idRecetaUrl);
}

// Menú responsivo: botón de hamburguesa y submenú
(function () {
    const boton = document.querySelector(".menu-boton");
    const menu = document.getElementById("menuPrincipal");
    if (boton && menu) {
        boton.addEventListener("click", function () {
            const abierto = menu.classList.toggle("abierto");
            boton.setAttribute("aria-expanded", abierto);
        });
    }

    document.querySelectorAll(".sub-boton").forEach(function (sub) {
        sub.addEventListener("click", function () {
            const item = sub.parentElement;
            const abierto = item.classList.toggle("abierto");
            sub.setAttribute("aria-expanded", abierto);
        });
    });
})();

// Carrusel: cambio automático, flechas e indicadores
(function () {
    const carrusel = document.querySelector(".carrusel");
    if (!carrusel) {
        return;
    }

    const slides = carrusel.querySelectorAll(".slide");
    const puntos = carrusel.querySelectorAll(".punto");
    let actual = 0;
    let temporizador = null;

    function mostrar(indice) {
        actual = (indice + slides.length) % slides.length;
        slides.forEach(function (slide, i) {
            slide.classList.toggle("activo", i === actual);
        });
        puntos.forEach(function (punto, i) {
            punto.classList.toggle("activo", i === actual);
        });
    }

    function iniciar() {
        detener();
        temporizador = setInterval(function () { mostrar(actual + 1); }, 6000);
    }

    function detener() {
        if (temporizador) {
            clearInterval(temporizador);
            temporizador = null;
        }
    }

    carrusel.querySelector(".anterior").addEventListener("click", function () { mostrar(actual - 1); iniciar(); });
    carrusel.querySelector(".siguiente").addEventListener("click", function () { mostrar(actual + 1); iniciar(); });
    puntos.forEach(function (punto, i) {
        punto.addEventListener("click", function () { mostrar(i); iniciar(); });
    });

    carrusel.addEventListener("mouseenter", detener);
    carrusel.addEventListener("mouseleave", iniciar);
    iniciar();
})();

// Semana 7 - Vida saludable (vida-saludable.html)
(function () {
    // Reinicia una animación CSS quitando y volviendo a poner la clase "activa"
    function activar(elemento) {
        elemento.classList.remove("activa");
        void elemento.offsetWidth;       // fuerza el repintado para que la animación vuelva a empezar
        elemento.classList.add("activa");
    }

    // Consejo del día: cambia el texto y repite la animación de deslizamiento
    const consejoTexto = document.getElementById("consejoTexto");
    const consejoBoton = document.getElementById("consejoSiguiente");
    if (consejoTexto && consejoBoton) {
        const consejos = [
            "Come variado, mantén el equilibrio y disfruta cada comida: tu cuerpo lo nota.",
            "Llena la mitad de tu plato con verduras y frutas de distintos colores.",
            "Bebe agua durante el día; no esperes a tener sed.",
            "Mastica despacio: tu cuerpo tarda unos minutos en sentirse satisfecho.",
            "Prefiere cereales integrales y legumbres como fuente de energía y fibra.",
            "Duerme entre 7 y 8 horas: el descanso también es parte de la nutrición."
        ];
        let actual = 0;
        consejoBoton.addEventListener("click", function () {
            actual = (actual + 1) % consejos.length;
            consejoTexto.textContent = consejos[actual];
            activar(consejoTexto);
        });
    }

    // Las animaciones de texto empiezan cuando la sección entra en pantalla
    const objetivos = document.querySelectorAll(".consejo-texto, .plato-titulo");
    if (objetivos.length > 0) {
        if ("IntersectionObserver" in window) {
            const observador = new IntersectionObserver(function (entradas) {
                entradas.forEach(function (entrada) {
                    if (entrada.isIntersecting) {
                        activar(entrada.target);
                        observador.unobserve(entrada.target);
                    }
                });
            }, { threshold: 0.4 });
            objetivos.forEach(function (objetivo) { observador.observe(objetivo); });
        } else {
            objetivos.forEach(activar);
        }
    }

    // Tu meta de hoy: la barra cambia de ancho con una transición y se escucha transitionend
    const barra = document.getElementById("metaBarra");
    const relleno = document.getElementById("metaRelleno");
    const estado = document.getElementById("metaEstado");
    const sumar = document.getElementById("metaSumar");
    const reiniciar = document.getElementById("metaReiniciar");
    if (barra && relleno && estado && sumar && reiniciar) {
        const META = 5;
        const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let porciones = 0;

        function mostrarEstado() {
            if (porciones >= META) {
                estado.textContent = "¡Meta cumplida! Registraste las " + META + " porciones de hoy.";
            } else {
                estado.textContent = "Porciones registradas: " + porciones + " de " + META + ".";
            }
        }

        function actualizar() {
            relleno.className = "meta-relleno nivel-" + porciones;
            barra.setAttribute("aria-valuenow", porciones);
            if (sinMovimiento) {
                mostrarEstado();         // sin transición no habrá transitionend
            }
        }

        // transitionend: se dispara cuando termina la transición del ancho
        relleno.addEventListener("transitionend", function (evento) {
            if (evento.propertyName !== "width") {
                return;
            }
            mostrarEstado();
            if (porciones < META) {
                estado.textContent += " (actualizado en " + evento.elapsedTime.toFixed(1) + " s)";
            }
        });

        sumar.addEventListener("click", function () {
            if (porciones < META) {
                porciones++;
                actualizar();
            }
        });

        reiniciar.addEventListener("click", function () {
            porciones = 0;
            actualizar();
            if (!sinMovimiento) {
                estado.textContent = "Porciones registradas: 0 de " + META + ".";
            }
        });
    }
})();

// Formularios (contacto.html y reclamos.html): validación del navegador y mensaje de confirmación
document.querySelectorAll('form[data-formulario]:not([data-formulario="citas"])').forEach(function (formulario) {
    const mensaje = formulario.querySelector(".mensaje-formulario");

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();          // no hay servidor: se simula el envío
        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }
        if (formulario.getAttribute("data-formulario") === "reclamo") {
            const codigo = "HR-" + new Date().getFullYear() + "-" + String(Math.floor(Math.random() * 9000) + 1000);
            mensaje.textContent = "Tu reclamo fue registrado con el código " + codigo + ". Te responderemos por correo en un plazo máximo de 15 días hábiles.";
        } else {
            mensaje.textContent = "¡Gracias! Recibimos tu mensaje y te responderemos pronto.";
        }
        mensaje.hidden = false;
        formulario.reset();
    });

    formulario.addEventListener("reset", function () {
        mensaje.hidden = true;
    });
});

// Reserva de citas virtuales (citas-virtuales.html)
(function () {
    const formCitas = document.getElementById("formCitas");
    if (!formCitas) {
        return;
    }

    const inputFecha = document.getElementById("citaFecha");
    if (inputFecha) {
        const hoy = new Date().toISOString().split("T")[0];
        inputFecha.setAttribute("min", hoy);
    }

    const mensaje = formCitas.querySelector(".mensaje-formulario");

    formCitas.addEventListener("submit", function (evento) {
        evento.preventDefault();
        if (!formCitas.checkValidity()) {
            formCitas.reportValidity();
            return;
        }

        const datos = new FormData(formCitas);
        const nombre = (datos.get("nombre") || "").toString().trim();
        const especialidad = (datos.get("especialidad") || "").toString();
        const fecha = (datos.get("fecha") || "").toString();
        const hora = (datos.get("hora") || "").toString();
        const plataforma = (datos.get("plataforma") || "").toString();
        const codigo = "CV-" + new Date().getFullYear() + "-" + String(Math.floor(Math.random() * 9000) + 1000);

        if (mensaje) {
            mensaje.textContent =
                "¡Cita agendada, " + nombre + "! Código: " + codigo +
                ". Atención virtual con " + especialidad + " el " + fecha +
                " a las " + hora + " vía " + plataforma +
                ". Enviamos el enlace de acceso a tu correo.";
            mensaje.hidden = false;
        }

        formCitas.reset();
    });

    formCitas.addEventListener("reset", function () {
        if (mensaje) {
            mensaje.hidden = true;
        }
    });
})();

// Desafíos diarios, semanales y mensuales (desafios.html)
(function () {
    const botones = document.querySelectorAll("[data-desafio]");
    const resumen = document.getElementById("resumenDesafios");
    const botonReiniciar = document.getElementById("reiniciarDesafios");

    if (botones.length === 0 || !resumen) {
        return;
    }

    function actualizarResumen() {
        let completados = 0;
        botones.forEach(function (btn) {
            if (btn.getAttribute("aria-pressed") === "true") {
                completados++;
            }
        });
        resumen.textContent = completados + " de " + botones.length + " desafíos marcados como completados.";
    }

    botones.forEach(function (boton) {
        boton.addEventListener("click", function () {
            const marcado = boton.getAttribute("aria-pressed") === "true";
            const nuevoEstado = !marcado;
            boton.setAttribute("aria-pressed", String(nuevoEstado));
            boton.textContent = nuevoEstado ? "Completado" : "Marcar completado";
            actualizarResumen();
        });
    });

    if (botonReiniciar) {
        botonReiniciar.addEventListener("click", function () {
            botones.forEach(function (boton) {
                boton.setAttribute("aria-pressed", "false");
                boton.textContent = "Marcar completado";
            });
            actualizarResumen();
        });
    }

    actualizarResumen();
})();

// Página de efectos (efectos.html): repetir animaciones y evento transitionend
(function () {
    // Botones "Repetir animación": quitan y vuelven a poner la clase para reiniciar la animación CSS
    document.querySelectorAll("[data-reiniciar]").forEach(function (boton) {
        boton.addEventListener("click", function () {
            const objetivo = document.getElementById(boton.getAttribute("data-reiniciar"));
            if (!objetivo) {
                return;
            }
            const clases = Array.from(objetivo.classList);
            objetivo.className = "";
            void objetivo.offsetWidth;       // fuerza el repintado
            objetivo.className = clases.join(" ");
        });
    });

    // Transición con evento: se registra cada transitionend (propiedad y segundos transcurridos)
    const barra = document.getElementById("fxCajaEvento");
    const boton = document.getElementById("fxBtnEvento");
    const registro = document.getElementById("fxRegistro");
    if (barra && boton && registro) {
        barra.addEventListener("transitionend", function (evento) {
            const item = document.createElement("li");
            item.textContent = "Terminó la transición de " + evento.propertyName + " tras " + evento.elapsedTime.toFixed(1) + " s.";
            registro.appendChild(item);
        });
        boton.addEventListener("click", function () {
            const activa = barra.classList.toggle("activa");
            boton.textContent = activa ? "Volver al inicio" : "Activar transición";
        });
    }
})();