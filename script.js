
const emociones = {

    alegria: {
        nombre: "Alegría",
        color: "#F5E66B",
        descripcion: "La alegría es una emoción que aparece cuando vivimos experiencias agradables, conseguimos algo que deseábamos o compartimos momentos especiales.",

        porque: [
            "Cuando obtienes una buena calificación.",
            "Cuando compartes tiempo con tus amigos.",
            "Cuando consigues una meta personal.",
            "Cuando haces algo que realmente disfrutas."
        ],

        identificar: [
            "Tienes ganas de compartir tus experiencias.",
            "Te sientes motivado para realizar actividades.",
            "Disfrutas más los momentos que estás viviendo.",
            "Te sientes satisfecho con algún logro."
        ],

        hacer: [
            "Disfruta el momento sin preocuparte por lo que sigue.",
            "Comparte tu felicidad con las personas que aprecias.",
            "Reconoce tus logros, incluso los pequeños.",
            "Guarda recuerdos de las experiencias positivas."
        ]
    },

    confianza: {
        nombre: "Confianza",
        color: "#36D66B",
        descripcion: "La confianza es una emoción relacionada con sentir seguridad, aceptación y tranquilidad con uno mismo o con otras personas.",

        porque: [
            "Cuando alguien te demuestra que puedes confiar en él.",
            "Cuando consigues superar una dificultad.",
            "Cuando te sientes aceptado en un grupo.",
            "Cuando reconoces tus propias capacidades."
        ],

        identificar: [
            "Te sientes cómodo expresando tus opiniones.",
            "Puedes participar sin sentir tanta inseguridad.",
            "Te resulta más fácil pedir ayuda.",
            "Reconoces tus habilidades y cualidades."
        ],

        hacer: [
            "Reconoce las cosas que haces bien.",
            "Rodéate de personas que te respeten.",
            "Atrévete a participar en nuevas actividades.",
            "Recuerda que equivocarte no significa que seas incapaz."
        ]
    },

    miedo: {
        nombre: "Miedo",
        color: "#078C18",
        descripcion: "El miedo aparece cuando percibimos una situación como amenazante, desconocida o difícil de enfrentar.",

        porque: [
            "Cuando tienes que hablar frente a todo el salón.",
            "Cuando enfrentas una situación desconocida.",
            "Cuando te preocupa cometer un error.",
            "Cuando tienes que tomar una decisión importante."
        ],

        identificar: [
            "Piensas constantemente en lo que podría salir mal.",
            "Evitas algunas situaciones por inseguridad.",
            "Sientes preocupación ante algo desconocido.",
            "Te cuesta decidir qué hacer."
        ],

        hacer: [
            "Identifica exactamente qué situación te preocupa.",
            "Habla con alguien en quien confíes.",
            "Infórmate sobre aquello que te genera inseguridad.",
            "Enfrenta las situaciones poco a poco y pide apoyo cuando lo necesites."
        ]
    },

    sorpresa: {
        nombre: "Sorpresa",
        color: "#49B9E9",
        descripcion: "La sorpresa aparece cuando sucede algo inesperado. Puede ser agradable, desagradable o simplemente algo que no imaginábamos.",

        porque: [
            "Cuando recibes una noticia inesperada.",
            "Cuando alguien prepara algo especial para ti.",
            "Cuando sucede algo que no tenías planeado.",
            "Cuando descubres algo nuevo."
        ],

        identificar: [
            "Te cuesta reaccionar inmediatamente.",
            "Sientes curiosidad por lo que acaba de suceder.",
            "Necesitas un momento para comprender la situación.",
            "Cambian rápidamente tus pensamientos sobre lo ocurrido."
        ],

        hacer: [
            "Date un momento para comprender lo que sucedió.",
            "Pregunta si tienes dudas sobre la situación.",
            "Expresa cómo te hizo sentir la noticia.",
            "Si la sorpresa fue desagradable, busca apoyo."
        ]
    },

    tristeza: {
        nombre: "Tristeza",
        color: "#3734C9",
        descripcion: "La tristeza es una emoción que puede aparecer cuando experimentamos pérdidas, decepciones, dificultades o situaciones que nos afectan emocionalmente.",

        porque: [
            "Cuando tienes problemas con tus amigos.",
            "Cuando una situación no sale como esperabas.",
            "Cuando extrañas a alguien.",
            "Cuando tienes dificultades personales o familiares."
        ],

        identificar: [
            "Tienes menos ganas de realizar algunas actividades.",
            "Piensas mucho en una situación que te afectó.",
            "Necesitas más tiempo para estar tranquilo.",
            "Sientes deseos de hablar sobre lo que te sucede."
        ],

        hacer: [
            "Permítete expresar lo que estás sintiendo.",
            "Habla con una persona de confianza.",
            "Realiza alguna actividad que disfrutes.",
            "Si la tristeza continúa o afecta tu vida diaria, busca apoyo de un orientador o profesional."
        ]
    },

    aversion: {
        nombre: "Aversión",
        color: "#D52CCB",
        descripcion: "La aversión es una emoción relacionada con el rechazo, el desagrado o la incomodidad ante determinadas situaciones, comportamientos o experiencias.",

        porque: [
            "Cuando alguien no respeta tus límites.",
            "Cuando presencias una situación injusta.",
            "Cuando algo te produce desagrado.",
            "Cuando una experiencia te resulta incómoda."
        ],

        identificar: [
            "Sientes rechazo hacia determinada situación.",
            "Prefieres alejarte de algo que te incomoda.",
            "Identificas comportamientos que no te agradan.",
            "Necesitas establecer límites."
        ],

        hacer: [
            "Identifica qué situación te está causando incomodidad.",
            "Expresa tus límites de manera respetuosa.",
            "Aléjate de situaciones que te hagan sentir inseguro.",
            "Busca apoyo si alguien está faltándote al respeto."
        ]
    },

    enojo: {
        nombre: "Ira",
        color: "#F01419",
        descripcion: "La ira aparece cuando sentimos que algo nos molesta, nos parece injusto o afecta nuestros límites personales.",

        porque: [
            "Cuando tienes una discusión con un compañero.",
            "Cuando alguien no respeta tus opiniones.",
            "Cuando las cosas no salen como esperabas.",
            "Cuando sientes que no te están escuchando."
        ],

        identificar: [
            "Piensas constantemente en lo que te molestó.",
            "Te cuesta mantener la calma.",
            "Tienes ganas de responder inmediatamente.",
            "Te resulta difícil concentrarte en otra actividad."
        ],

        hacer: [
            "Haz una pausa antes de responder.",
            "Respira lentamente y date un momento.",
            "Explica lo que te molestó sin agredir a nadie.",
            "Busca una solución cuando estés más tranquilo."
        ]
    },

    anticipacion: {
        nombre: "Anticipación",
        color: "#F59A19",
        descripcion: "La anticipación aparece cuando pensamos en algo que podría suceder. Puede generar emoción, interés, expectativa o preocupación.",

        porque: [
            "Cuando esperas los resultados de un examen.",
            "Cuando estás por participar en un evento escolar.",
            "Cuando tienes un proyecto importante.",
            "Cuando esperas una noticia."
        ],

        identificar: [
            "Piensas mucho en lo que podría suceder.",
            "Tienes curiosidad por conocer los resultados.",
            "Sientes emoción o inquietud por el futuro.",
            "Te preparas mentalmente para una situación."
        ],

        hacer: [
            "Concéntrate en las cosas que puedes controlar.",
            "Organiza tus actividades con anticipación.",
            "Evita imaginar únicamente resultados negativos.",
            "Disfruta el presente mientras esperas lo que viene."
        ]
    }
};


function mostrarEmocion(tipo) {

    const emocion = emociones[tipo];

    if (!emocion) return;

    const resultado = document.getElementById("resultado-emocion");

    resultado.style.borderTop = "7px solid " + emocion.color;

    resultado.innerHTML = `

        <div class="detalle-emocion">

            <h2 style="color:${emocion.color}">
                ${emocion.nombre}
            </h2>

            <p class="descripcion-emocion">
                ${emocion.descripcion}
            </p>

            <div class="detalle-grid">

                <div class="detalle-card">
                    <h3>¿Por qué puedo sentirme así?</h3>

                    <ul>
                        ${emocion.porque.map(item =>
                            `<li>${item}</li>`
                        ).join("")}
                    </ul>
                </div>

                <div class="detalle-card">
                    <h3>¿Cómo puedo identificarla?</h3>

                    <ul>
                        ${emocion.identificar.map(item =>
                            `<li>${item}</li>`
                        ).join("")}
                    </ul>
                </div>

                <div class="detalle-card recomendacion">
                    <h3>¿Qué puedo hacer?</h3>

                    <ul>
                        ${emocion.hacer.map(item =>
                            `<li>${item}</li>`
                        ).join("")}
                    </ul>
                </div>

            </div>

            <p class="nota-emocion">
                Recuerda: cada persona experimenta sus emociones
                de manera diferente. No existe una forma única
                de sentirse.
            </p>

        </div>

    `;

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


function mostrarEmocion(tipo) {

    const emocion = emociones[tipo];

    document.getElementById("resultado-emocion").innerHTML = `
        <h3>${emocion.nombre}</h3>
        <p>${emocion.texto}</p>
    `;

}

function evaluarTest() {

    const p1 = document.getElementById("pregunta1").value;
    const p2 = document.getElementById("pregunta2").value;
    const p3 = document.getElementById("pregunta3").value;

    const resultado = document.getElementById("resultado-test");

    if (p1 === "" || p2 === "" || p3 === "") {
        resultado.innerHTML = "Por favor, responde las tres preguntas para continuar.";
        return;
    }

    let mensaje = "";

    if (p1 === "feliz") {
        mensaje = "¡Qué bueno! Disfruta tus buenos momentos y recuerda qué cosas contribuyen a tu bienestar.";
    }

    else if (p1 === "triste") {
        mensaje = "Está bien tener días difíciles. Date tiempo para reconocer lo que sientes y considera hablar con alguien de confianza.";
    }

    else if (p1 === "estresado") {
        mensaje = "Parece que tienes muchas cosas en mente. Intenta organizar tus pendientes y tomar pequeños descansos.";
    }

    else if (p1 === "enojado") {
        mensaje = "Date un momento para reconocer qué te molestó. Puedes expresar tus sentimientos cuando estés listo.";
    }

    else {
        mensaje = "No siempre es fácil entender lo que sentimos. Puedes tomarte un tiempo para conocerte y descubrir qué necesitas.";
    }

    if (p2 === "escuela") {
        mensaje += " Recuerda que tus calificaciones no definen tu valor como persona.";
    }

    if (p2 === "familia") {
        mensaje += " Si algo te preocupa en casa, busca un adulto de confianza con quien puedas hablar.";
    }

    if (p2 === "amigos") {
        mensaje += " Las amistades también pueden tener momentos difíciles. Mereces relaciones basadas en el respeto.";
    }

    if (p2 === "personal") {
        mensaje += " No tienes que resolver todo al mismo tiempo. Busca apoyo si lo necesitas.";
    }

    if (p3 === "no") {
        mensaje += " Intenta reservar unos minutos para realizar algo que disfrutes.";
    }

    else if (p3 === "poco") {
        mensaje += " Puedes intentar dedicarte un poco más de tiempo durante el día.";
    }

    resultado.innerHTML = `
        <h3>Una reflexión para ti ♡</h3>
        <p>${mensaje}</p>
        <p><strong>Recuerda:</strong> Este ejercicio es una reflexión personal, no un diagnóstico psicológico.</p>
    `;
}

const mensajes = [
    "No tienes que tener todo resuelto para seguir adelante.",
    "Tus emociones son importantes y merecen ser escuchadas.",
    "Está bien pedir ayuda cuando la necesitas.",
    "Un mal día no significa que tengas una mala vida.",
    "No te compares con los demás, cada persona tiene su propio proceso.",
    "También es un logro descansar y cuidar de ti.",
    "No necesitas ser perfecto para ser suficiente."
];

function cambiarMensaje() {

    const numero = Math.floor(Math.random() * mensajes.length);

    document.getElementById("mensaje").textContent = mensajes[numero];

}
/* =====================================
   ACTIVIDADES INTERACTIVAS
===================================== */

// 1. ¿CÓMO TE SIENTES HOY?

function elegirEmocion(emocion) {

    const consejos = {
        alegria: "¡Qué bueno que estés sintiendo alegría! Disfruta los momentos positivos y, si quieres, compártelos con alguien.",
        confianza: "Reconoce tus capacidades. Recuerda que confiar en ti también significa saber cuándo pedir ayuda.",
        miedo: "Es válido sentir miedo. Intenta identificar qué te preocupa y habla con alguien de confianza.",
        sorpresa: "Tómate un momento para comprender lo que pasó. No tienes que reaccionar inmediatamente.",
        tristeza: "Permítete reconocer lo que sientes. Hablar con alguien de confianza puede ayudarte.",
        aversion: "Identifica qué situación te provoca rechazo o desagrado y recuerda que puedes establecer límites respetuosos.",
        enojo: "Haz una pausa, respira con calma y piensa cómo expresar lo que te molestó sin lastimarte ni lastimar a alguien.",
        anticipacion: "Es normal sentir emoción o nervios por lo que viene. Concéntrate en lo que puedes hacer ahora."
    };

    const nombres = {
        alegria: "Alegría",
        confianza: "Confianza",
        miedo: "Miedo",
        sorpresa: "Sorpresa",
        tristeza: "Tristeza",
        aversion: "Aversión",
        enojo: "Ira",
        anticipacion: "Anticipación"
    };

    const resultado = document.getElementById("respuesta-emocion");

    resultado.innerHTML = `
        <h4>Hoy elegiste: ${nombres[emocion]}</h4>
        <p>${consejos[emocion]}</p>
        <p><strong>Recuerda:</strong> Todas las emociones son válidas. Lo importante es aprender a reconocerlas y expresarlas de manera saludable.</p>
    `;
}


// 2. TEST DE EMOCIONES

function calcularTest() {

    const respuestas = [
        document.getElementById("pregunta1").value,
        document.getElementById("pregunta2").value,
        document.getElementById("pregunta3").value,
        document.getElementById("pregunta4").value
    ];

    const resultado = document.getElementById("resultado-test");

    if (respuestas.includes("")) {
        resultado.innerHTML = `
            <p>Contesta las cuatro preguntas para conocer tus resultados.</p>
        `;
        return;
    }

    const conteo = {};

    respuestas.forEach(function(emocion) {
        conteo[emocion] = (conteo[emocion] || 0) + 1;
    });

    const nombres = {
        alegria: "Alegría",
        confianza: "Confianza",
        miedo: "Miedo",
        sorpresa: "Sorpresa",
        tristeza: "Tristeza",
        aversion: "Aversión",
        enojo: "Ira",
        anticipacion: "Anticipación"
    };

    const mayor = Math.max(...Object.values(conteo));

    const emocionesPrincipales = Object.keys(conteo).filter(function(emocion) {
        return conteo[emocion] === mayor;
    });

    const resultadoNombres = emocionesPrincipales.map(function(emocion) {
        return nombres[emocion];
    });

    resultado.innerHTML = `
        <h4>¡Terminaste el test!</h4>
        <p>En tus respuestas aparecieron principalmente estas emociones:</p>
        <strong>${resultadoNombres.join(", ")}</strong>
        <p>Este resultado solamente resume las opciones que seleccionaste. No define tu personalidad ni significa que siempre sientas esas emociones.</p>
    `;
}


// 3. SITUACIONES ESCOLARES

function revisarSituaciones() {

    const respuestasCorrectas = {
        situacion1: "tristeza",
        situacion2: "anticipacion",
        situacion3: "confianza"
    };

    const nombres = {
        tristeza: "Tristeza",
        anticipacion: "Anticipación",
        confianza: "Confianza"
    };

    let puntos = 0;
    let contestadas = 0;

    for (let id in respuestasCorrectas) {

        const respuesta = document.getElementById(id).value;

        if (respuesta !== "") {
            contestadas++;

            if (respuesta === respuestasCorrectas[id]) {
                puntos++;
            }
        }
    }

    const resultado = document.getElementById("resultado-situaciones");

    if (contestadas < 3) {
        resultado.innerHTML = `
            <p>Necesitas responder las tres situaciones antes de comprobarlas.</p>
        `;
        return;
    }

    resultado.innerHTML = `
        <h4>Resultado de la actividad</h4>
        <p>Coincidiste con ${puntos} de las 3 respuestas esperadas.</p>
        <p><strong>Respuestas posibles:</strong></p>
        <p>Situación 1: ${nombres.tristeza}</p>
        <p>Situación 2: ${nombres.anticipacion}</p>
        <p>Situación 3: ${nombres.confianza}</p>
        <p>Recuerda que estas son respuestas posibles. Cada estudiante puede experimentar emociones diferentes ante una misma situación.</p>
    `;
}


// 4. DIARIO EMOCIONAL

function mostrarReflexion() {

    const emocion = document.getElementById("diario-emocion").value;
    const texto = document.getElementById("diario-texto").value.trim();
    const aprendizaje = document.getElementById("diario-aprendizaje").value.trim();

    const resultado = document.getElementById("resultado-diario");

    if (emocion === "" || texto === "" || aprendizaje === "") {

        resultado.innerHTML = `
            <p>Completa los tres apartados para terminar tu reflexión.</p>
        `;

        return;
    }

    resultado.innerHTML = `
        <h4>¡Terminaste tu reflexión!</h4>
        <p>Hoy reconociste la emoción de: <strong>${escaparTexto(emocion)}</strong>.</p>
        <p>Tomarte un momento para reconocer tus emociones es un buen paso para conocerte mejor.</p>
        <p>Recuerda que puedes hablar con una persona adulta de confianza si necesitas apoyo.</p>
    `;

}

function limpiarDiario() {

    document.getElementById("diario-emocion").value = "";
    document.getElementById("diario-texto").value = "";
    document.getElementById("diario-aprendizaje").value = "";
    document.getElementById("resultado-diario").innerHTML = "";

}


// Evita que el texto escrito en el diario se interprete como HTML.

function escaparTexto(texto) {

    const elemento = document.createElement("div");
    elemento.textContent = texto;

    return elemento.innerHTML;
}


// 5. JUEGO DE EMOCIONES

const preguntasJuego = [

    {
        pregunta: "Situación: recibes una noticia que no esperabas.",
        respuesta: "sorpresa",
        explicacion: "La sorpresa puede aparecer cuando sucede algo inesperado."
    },

    {
        pregunta: "Situación: logras una meta por la que trabajaste mucho.",
        respuesta: "alegria",
        explicacion: "La alegría puede aparecer cuando conseguimos algo importante."
    },

    {
        pregunta: "Situación: tienes que enfrentar algo que te preocupa.",
        respuesta: "miedo",
        explicacion: "El miedo puede aparecer cuando percibimos una situación como amenazante o incierta."
    },

    {
        pregunta: "Situación: alguien te demuestra que puedes contar con él.",
        respuesta: "confianza",
        explicacion: "La confianza se relaciona con sentir seguridad en alguien o en uno mismo."
    },

    {
        pregunta: "Situación: estás esperando un evento que te emociona.",
        respuesta: "anticipacion",
        explicacion: "La anticipación aparece cuando esperamos que algo suceda."
    },

    {
        pregunta: "Situación: algo que ocurrió te hizo sentir muy molesto.",
        respuesta: "enojo",
        explicacion: "La ira puede aparecer cuando algo nos molesta o nos parece injusto."
    },

    {
        pregunta: "Situación: ocurre algo que te causa desagrado o rechazo.",
        respuesta: "aversion",
        explicacion: "La aversión se relaciona con el rechazo o desagrado."
    },

    {
        pregunta: "Situación: extrañas algo o a alguien importante para ti.",
        respuesta: "tristeza",
        explicacion: "La tristeza puede aparecer cuando extrañamos a alguien o atravesamos una situación difícil."
    }

];

let numeroJuego = 0;

function comprobarJuego() {

    const respuesta = document.getElementById("respuesta-juego").value;
    const resultado = document.getElementById("resultado-juego");

    if (respuesta === "") {
        resultado.innerHTML = `
            <p>Selecciona una emoción antes de comprobar.</p>
        `;
        return;
    }

    const preguntaActual = preguntasJuego[numeroJuego];

    if (respuesta === preguntaActual.respuesta) {

        resultado.innerHTML = `
            <h4>¡Muy bien!</h4>
            <p>${preguntaActual.explicacion}</p>
        `;

    } else {

        resultado.innerHTML = `
            <h4>¡Sigue aprendiendo!</h4>
            <p>Una respuesta posible es otra emoción. ${preguntaActual.explicacion}</p>
            <p>Recuerda que una misma situación puede provocar emociones distintas.</p>
        `;

    }

}

function siguienteJuego() {

    numeroJuego++;

    if (numeroJuego >= preguntasJuego.length) {
        numeroJuego = 0;
    }

    document.getElementById("texto-juego").textContent =
        preguntasJuego[numeroJuego].pregunta;

    document.getElementById("respuesta-juego").value = "";
    document.getElementById("resultado-juego").innerHTML = "";

}