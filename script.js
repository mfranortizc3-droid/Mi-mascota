const usuarios = [
    {
        id: 1,
        correo: "francisca@email.com",
        contraseña: "123456",
        rol: "cliente",
        mascotaId: 3
    },
    {
        id: 2,
        correo: "recepcion@clinicavet.com",
        contraseña: "123456",
        rol: "recepcionista",
        mascotaId: null
    },
    {
        id: 3,
        correo: "veterinario@clinicavet.com",
        contraseña: "123456",
        rol: "veterinario",
        mascotaId: null
    },
    {
        id: 4,
        correo: "admin@clinicavet.com",
        contraseña: "123456",
        rol: "admin",
        mascotaId: null
    }
];

let usuarioActual = null;
let mascotaActualId = null;

const mascotas = [
    {
        id: 1,
        nombre: "Malia",
        especie: "Canino",
        raza: "Husky Siberiano",
        sexo: "Hembra",
        edad: 4,
        peso: 28,

        dueño: {
            nombre: "Malia Perez",
            telefono: "999123456",
            correo: "malia.perez@gmail.com"
        },

        atenciones: [
            {
                fecha: "20 septiembre 2026",
                veterinario: "Alexander Lopez",
                motivo: "Dolor de guatita",
                diagnostico: "Gastroenteritis",
                indicaciones: "Control en 7 días, administrar contron cada 8 horas"
            },
            {
                fecha: "3 julio 2026",
                veterinario: "Maria Gonzalez",
                motivo: "Control de rutina",
                diagnostico: "Sano",
                indicaciones: "Mantener alimentación balanceada y ejercicio diario"
            }
        ],
        vacunas: [
            {
                nombre: "Antirrábica",
                fecha: "15 marzo 2026",
                proxima: "15 marzo 2027",
                veterinario: "Alexander Lopez"
            },
            {
                nombre: "Triple felina",
                fecha: "10 enero 2026",
                proxima: "10 enero 2027",
                veterinario: "Maria Gonzalez"
            }
        ]
    },

    {
        id: 2,
        nombre: "Loreta",
        especie: "Gato",
        raza: "Grisacea",
        sexo: "Hembra",
        edad: 15,
        peso: 5,

         dueño: {
            nombre: "Ian Poveda",
            telefono: "999654321",
            correo: "ian.poveda@gmail.com"
        },

        atenciones: [
            {
                fecha: "20 septiembre 2026",
                veterinario: "Alexander Lopez",
                motivo: "Dolor de guatita",
                diagnostico: "Gastroenteritis",
                indicaciones: "Control en 7 días, administrar contron cada 8 horas"
            },
            {
                fecha: "3 julio 2026",
                veterinario: "Maria Gonzalez",
                motivo: "Vacunación anual",
                diagnostico: "Sano",
                indicaciones: "Próxima vacunación en 12 meses"
            }
        ],
        vacunas: [
            {
                nombre: "Triple felina",
                fecha: "20 mayo 2026",
                proxima: "20 mayo 2027",
                veterinario: "Maria Gonzalez"
            },
            {
                nombre: "Antirrábica",
                fecha: "12 febrero 2026",
                proxima: "12 febrero 2027",
                veterinario: "Alexander Lopez"
            }
        ]
    },
    {
        id: 3,
        nombre: "Jake",
        especie: "Canino",
        raza: "Husky Siberiano",
        sexo: "Macho",
        edad: 10,
        peso: 40,


        dueño: {
            nombre: "Francisca Ortiz",
            telefono: "999219770",
            correo: "m.franortizc3@gmail.com"
        },
         atenciones: [
            {
                fecha: "20 septiembre 2026",
                veterinario: "Alexander Lopez",
                motivo: "Dolor de guatita",
                diagnostico: "Gastroenteritis",
                indicaciones: "Control en 7 días, administrar contron cada 8 horas"
            },
            {
                fecha: "3 julio 2026",
                veterinario: "Maria Gonzalez",
                motivo: "Control de rutina",
                diagnostico: "Sano",
                indicaciones: "Mantener alimentación balanceada y ejercicio diario"
            }
        ],
        vacunas: [
            {
                nombre: "Antirrábica",
                fecha: "10 abril 2026",
                proxima: "10 abril 2027",
                veterinario: "Alexander Lopez"
            },
            {
                nombre: "Séxtuple canina",
                fecha: "8 diciembre 2025",
                proxima: "8 diciembre 2026",
                veterinario: "Maria Gonzalez"
            }
        ]
    },
    {
        id: 4,
        nombre: "Dominga",
        especie: "Canino",
        raza: "Chihuahua",
        sexo: "Hembra",
        edad: 10,
        peso: 4,


        dueño: {
            nombre: "Rosa Duarte",
            telefono: "999345678",
            correo: "rosa.duarte@gmail.com"
        },
         atenciones: [
            {
                fecha: "20 septiembre 2026",
                veterinario: "Alexander Lopez",
                motivo: "Dolor de guatita",
                diagnostico: "Gastroenteritis",
                indicaciones: "Control en 7 días, administrar contron cada 8 horas"
            },
            {
                fecha: "3 julio 2026",
                veterinario: "Maria Gonzalez",
                motivo: "Vacunación anual",
                diagnostico: "Sano",
                indicaciones: "Próxima vacunación en 12 meses"
            }
        ],
        vacunas: [
            {
                nombre: "Antirrábica",
                fecha: "5 junio 2026",
                proxima: "5 junio 2027",
                veterinario: "Alexander Lopez"
            },
            {
                nombre: "Séxtuple canina",
                fecha: "3 noviembre 2025",
                proxima: "3 noviembre 2026",
                veterinario: "Maria Gonzalez"
            }
        ]

    },
];

const listaMascota = document.getElementById("lista-mascota");



const usuario = verificarSesion();

if (usuario) {
    aplicarPermisos(usuario);
    mostrarFormularioAtencion();
    mostrarFormularioVacuna();
}

buscarMascotas();

function mostrarMascota(id) {
    mascotaActualId = id;

    const mascotaSeleccionada =
        mascotas.find(function(mascota) {
            return mascota.id === id;
        });

    document.getElementById("nombre-ficha").textContent =
        "Ficha de " + mascotaSeleccionada.nombre;

    document.getElementById("nombre").textContent =
        mascotaSeleccionada.nombre;

    document.getElementById("especie").textContent =
        mascotaSeleccionada.especie;

    document.getElementById("raza").textContent =
        mascotaSeleccionada.raza;

    document.getElementById("sexo").textContent =
        mascotaSeleccionada.sexo;

    document.getElementById("edad").textContent =
        mascotaSeleccionada.edad + " años";

    document.getElementById("peso").textContent =
        mascotaSeleccionada.peso + " kg";


    document.getElementById("dueño-nombre").textContent =
        mascotaSeleccionada.dueño.nombre;

    document.getElementById("dueño-telefono").textContent =
        mascotaSeleccionada.dueño.telefono;

    document.getElementById("dueño-correo").textContent =
        mascotaSeleccionada.dueño.correo;


    mostrarAtenciones(mascotaSeleccionada.atenciones);
    mostrarVacunas(mascotaSeleccionada.vacunas || []);
}

function mostrarAtenciones(atenciones) {
    const contenedor = document.getElementById("historial-atenciones");
    contenedor.innerHTML = "";

    atenciones.forEach(function(atencion) {
        const div = document.createElement("div");
        div.classList.add("atencion");

        div.innerHTML = `
            <div class="atencion-encabezado">
                <strong>${atencion.fecha}</strong>
                <span>${atencion.veterinario}</span>
            </div>
            <p><strong>Motivo:</strong> ${atencion.motivo}</p>
            <p><strong>Diagnóstico:</strong> ${atencion.diagnostico}</p>
            <p><strong>Indicaciones:</strong> ${atencion.indicaciones}</p>
        `;

        contenedor.appendChild(div);
    });
}

function mostrarFichaCliente(id) {
    mascotaActualId = id;

    const mascotaSeleccionada = mascotas.find(function(m) {
        return m.id === id;
    });

    document.getElementById("nombre-ficha").textContent =
        "Ficha de " + mascotaSeleccionada.nombre;

    document.getElementById("nombre").textContent =
        mascotaSeleccionada.nombre;

    document.getElementById("especie").textContent =
        mascotaSeleccionada.especie;

    document.getElementById("raza").textContent =
        mascotaSeleccionada.raza;

    document.getElementById("sexo").textContent =
        mascotaSeleccionada.sexo;

    document.getElementById("edad").textContent =
        mascotaSeleccionada.edad + " años";

    document.getElementById("peso").textContent =
        mascotaSeleccionada.peso + " kg";

    document.getElementById("dueño-nombre").textContent =
        mascotaSeleccionada.dueño.nombre;

    document.getElementById("dueño-telefono").textContent =
        mascotaSeleccionada.dueño.telefono;

    document.getElementById("dueño-correo").textContent =
        mascotaSeleccionada.dueño.correo;

    mostrarAtenciones(mascotaSeleccionada.atenciones);
    mostrarVacunas(mascotaSeleccionada.vacunas || []);
}

function seleccionarMascota(id) {
    const esCliente = window.location.pathname.includes("index.html") ||
                       window.location.pathname.endsWith("/");

    if (esCliente) {
        mostrarFichaCliente(id);
    } else {
        mostrarMascota(id);
    }
}

function iniciarSesion(correo, contraseña) {
    const usuario = usuarios.find(function(u) {
        return u.correo === correo && u.contraseña === contraseña;
    });

    if (usuario) {
        usuarioActual = usuario;
        localStorage.setItem("usuarioActual", JSON.stringify(usuario));
        return true;
    }
    return false;
}

function cerrarSesion() {
    usuarioActual = null;
    localStorage.removeItem("usuarioActual");
    window.location.href = "login.html";
}

function obtenerUsuarioActual() {
    if (usuarioActual) {
        return usuarioActual;
    }
    const guardado = localStorage.getItem("usuarioActual");
    if (guardado) {
        usuarioActual = JSON.parse(guardado);
        return usuarioActual;
    }
    return null;
}

function puedeVerMascota(usuario, mascota) {
    if (usuario.rol === "cliente") {
        return mascota.id === usuario.mascotaId;
    }
    return true;
}

function aplicarPermisos(usuario) {
    if (usuario.rol === "cliente") {
        const botones = document.querySelectorAll(".boton-editar, .boton-registrar");
        botones.forEach(function(boton) {
            boton.style.display = "none";
        });
    }
}

function verificarSesion() {
    const usuario = obtenerUsuarioActual();
    const esPaginaLogin = window.location.pathname.includes("login.html");

    if (!usuario && !esPaginaLogin) {
        window.location.href = "login.html";
        return null;
    }

    if (usuario && esPaginaLogin) {
        window.location.href = "index.html";
        return null;
    }

    return usuario;
}

const formLogin = document.getElementById("form-login");
if (formLogin) {
    formLogin.addEventListener("submit", function(event) {
        event.preventDefault();

        const correo = document.getElementById("correo").value;
        const contraseña = document.getElementById("contraseña").value;
        const mensajeError = document.getElementById("mensaje-error");

        if (iniciarSesion(correo, contraseña)) {
            window.location.href = "index.html";
        } else {
            mensajeError.textContent = "Correo o contraseña incorrectos";
        }
    });
}

function toggleFormularioAtencion() {
    const formulario = document.getElementById("formulario-atencion");
    if (formulario.style.display === "none") {
        formulario.style.display = "block";
    } else {
        formulario.style.display = "none";
    }
}

function guardarNuevaAtencion() {
    const mascotaSeleccionada = mascotas.find(function(m) {
        return m.id === mascotaActualId;
    });

    if (!mascotaSeleccionada) {
        alert("Selecciona una mascota primero");
        return;
    }

    const nuevaAtencion = {
        fecha: document.getElementById("nueva-fecha").value,
        veterinario: document.getElementById("nueva-veterinario").value,
        motivo: document.getElementById("nueva-motivo").value,
        diagnostico: document.getElementById("nueva-diagnostico").value,
        indicaciones: document.getElementById("nueva-indicaciones").value
    };

    mascotaSeleccionada.atenciones.unshift(nuevaAtencion);

    mostrarAtenciones(mascotaSeleccionada.atenciones);

    document.getElementById("formulario-atencion").style.display = "none";
    document.getElementById("nueva-fecha").value = "";
    document.getElementById("nueva-veterinario").value = "";
    document.getElementById("nueva-motivo").value = "";
    document.getElementById("nueva-diagnostico").value = "";
    document.getElementById("nueva-indicaciones").value = "";
}

function mostrarFormularioAtencion() {
    const usuario = obtenerUsuarioActual();
    if (usuario && (usuario.rol === "veterinario" || usuario.rol === "admin")) {
        const btn = document.getElementById("btn-nueva-atencion");
        if (btn) {
            btn.style.display = "inline-block";
        }
    } else {
        const btn = document.getElementById("btn-nueva-atencion");
        if (btn) {
            btn.style.display = "none";
        }
    }
}

function toggleFormularioVacuna() {
    const formulario = document.getElementById("formulario-vacuna");
    if (formulario.style.display === "none") {
        formulario.style.display = "block";
    } else {
        formulario.style.display = "none";
    }
}

function guardarNuevaVacuna() {
    const mascotaSeleccionada = mascotas.find(function(m) {
        return m.id === mascotaActualId;
    });

    if (!mascotaSeleccionada) {
        alert("Selecciona una mascota primero");
        return;
    }

    const nuevaVacuna = {
        nombre: document.getElementById("nueva-vacuna-nombre").value,
        fecha: document.getElementById("nueva-vacuna-fecha").value,
        proxima: document.getElementById("nueva-vacuna-proxima").value,
        veterinario: document.getElementById("nueva-vacuna-veterinario").value
    };

    if (!mascotaSeleccionada.vacunas) {
        mascotaSeleccionada.vacunas = [];
    }
    mascotaSeleccionada.vacunas.unshift(nuevaVacuna);

    mostrarVacunas(mascotaSeleccionada.vacunas);

    document.getElementById("formulario-vacuna").style.display = "none";
    document.getElementById("nueva-vacuna-nombre").value = "";
    document.getElementById("nueva-vacuna-fecha").value = "";
    document.getElementById("nueva-vacuna-proxima").value = "";
    document.getElementById("nueva-vacuna-veterinario").value = "";
}

function mostrarVacunas(vacunas) {
    const contenedor = document.getElementById("historial-vacunas");
    if (!contenedor) return;

    contenedor.innerHTML = "";

    vacunas.forEach(function(vacuna) {
        const div = document.createElement("div");
        div.classList.add("atencion");

        div.innerHTML = `
            <div class="atencion-encabezado">
                <strong>${vacuna.nombre}</strong>
                <span>${vacuna.fecha}</span>
            </div>
            <p><strong>Próxima dosis:</strong> ${vacuna.proxima}</p>
            <p><strong>Veterinario:</strong> ${vacuna.veterinario}</p>
        `;

        contenedor.appendChild(div);
    });
}

function mostrarFormularioVacuna() {
    const usuario = obtenerUsuarioActual();
    if (usuario && (usuario.rol === "veterinario" || usuario.rol === "admin")) {
        const btn = document.getElementById("btn-nueva-vacuna");
        if (btn) {
            btn.style.display = "inline-block";
        }
    } else {
        const btn = document.getElementById("btn-nueva-vacuna");
        if (btn) {
            btn.style.display = "none";
        }
    }
}

function buscarMascotas() {
    const textoBusqueda = document.getElementById("buscador-input").value.toLowerCase();
    const usuario = obtenerUsuarioActual();

    let mascotasFiltradas = usuario
        ? mascotas.filter(function(m) { return puedeVerMascota(usuario, m); })
        : mascotas;

    if (textoBusqueda) {
        mascotasFiltradas = mascotasFiltradas.filter(function(m) {
            const nombreMascota = m.nombre.toLowerCase();
            const nombreDueno = m.dueño.nombre.toLowerCase();
            return nombreMascota.includes(textoBusqueda) || nombreDueno.includes(textoBusqueda);
        });
    }

    const lista = document.getElementById("lista-mascota");
    lista.innerHTML = "";

    mascotasFiltradas.forEach(function(mascota) {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-mascota");

        tarjeta.innerHTML = `
            <h3>${mascota.nombre}</h3>
            <p><strong>Especie:</strong> ${mascota.especie}</p>
            <p><strong>Raza:</strong> ${mascota.raza}</p>
            <p><strong>Edad:</strong> ${mascota.edad} años</p>
            <button onclick="seleccionarMascota(${mascota.id})">Ver Ficha</button>
        `;

        lista.appendChild(tarjeta);
    });
}

const buscadorInput = document.getElementById("buscador-input");
if (buscadorInput) {
    buscadorInput.addEventListener("input", buscarMascotas);
}
