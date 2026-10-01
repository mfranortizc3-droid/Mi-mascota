const mascota = [
    {
        id: 1,
        nombre: "Malia",
        especie: "Canino",
        raza: "Husky Siberiano",
        sexo: "Hembra",
        edad: 4,
        peso: 28,

        dueño: {
            nombre: " ",
            telefono: " " ,
            correo: " "
        },

        atenciones: [
            {
                fecha: "20 septiembre 2026",
                veterinario: "Alexander Lopez",
                motivo: "Dolor de guatita",
                diagnostico: "gastroenteritis",
                indicaciones:" contron en 7 dias"
            },
            { 
                fecha: "3 julio 2026",
                veterinario: "",
                motivo: "",
                diagnostico: "",
                indicaciones: ""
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
            telefono: " " ,
            correo: "ian.povedad@gmail.com",
        },

        atenciones: [
            {
                fecha: "20 septiembre 2026",
                veterinario: "Alexander Lopez",
                motivo: "Dolor de guatita",
                diagnostico: "gastroenteritis",
                indicaciones:" contron en 7 dias"
            },
            { 
                fecha: "3 julio 2026",
                veterinario: "",
                motivo: "",
                diagnostico: "",
                indicaciones: ""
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
            nombre: "Francisca Ortiz ",
            telefono: "999219770 " ,
            correo: "m.franortizc3@gmail.com "
        },
         atenciones: [
            {
                fecha: "20 septiembre 2026",
                veterinario: "Alexander Lopez",
                motivo: "Dolor de guatita",
                diagnostico: "gastroenteritis",
                indicaciones:" contron en 7 dias"
            },
            { 
                fecha: "3 julio 2026",
                veterinario: "",
                motivo: "",
                diagnostico: "",
                indicaciones: ""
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
            nombre: "Rosa Duarte ",
            telefono: " " ,
            correo: " "
        },
 atenciones: [
            {
                fecha: "20 septiembre 2026",
                veterinario: "Alexander Lopez",
                motivo: "Dolor de guatita",
                diagnostico: "gastroenteritis",
                indicaciones:" contron en 7 dias"
            },
            { 
                fecha: "3 julio 2026",
                veterinario: "",
                motivo: "",
                diagnostico: "",
                indicaciones: ""
            }
        ]

    },
];

console.log(mascota);

const listaMascota = document.getElementById("lista-mascota");





mascota.forEach(function(mascota) {

    const tarjeta = document.createElement("div");

    tarjeta.classList.add("tarjeta-mascota");

    tarjeta.innerHTML = `
        <h3>${mascota.nombre}</h3>

        <p>
            <strong>Especie:</strong>
            ${mascota.especie}
        </p>

        <p>
            <strong>Raza:</strong>
            ${mascota.raza}
        </p>

        <p>
            <strong>Edad:</strong>
            ${mascota.edad} años
        </p>

        <button
            onclick="mostrarMascota(${mascota.id})">
            Ver Ficha
        </button>
    `;

listaMascota.appendChild(tarjeta);

});

document.getElementById("nombre-ficha").textContent =
    "Ficha de " + mascota.nombre;

document.getElementById("nombre").textContent =
    mascota.nombre;

document.getElementById("especie").textContent =
    mascota.especie;

document.getElementById("raza").textContent =
    mascota.raza;

document.getElementById("sexo").textContent =
    mascota.sexo;

document.getElementById("edad").textContent =
    mascota.edad + " años";

document.getElementById("peso").textContent =
    mascota.peso + " kg";


    function mostrarMascota(id) {

    const mascotaSeleccionada =
        mascota.find(function(mascota) {
            return mascota.id === id;
        });

    console.log(mascotaSeleccionada);
}
function mostrarMascota(id) {

    const mascotaSeleccionada =
        mascota.find(function(mascota) {
            return mascota.id === id;
        });

 // Datos de la mascota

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


    // Datos del dueño

    document.getElementById("dueño-nombre").textContent =
        mascotaSeleccionada.dueño.nombre;

    document.getElementById("dueño-telefono").textContent =
        mascotaSeleccionada.dueño.telefono;

    document.getElementById("dueño-correo").textContent =
        mascotaSeleccionada.dueño.email;


    // Historial

    mostrarAtenciones(mascotaSeleccionada.atenciones);
}