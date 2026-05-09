const gridMesas = document.getElementById("gridMesas");
const listaReservas = document.getElementById("listaReservas");
const selectMesa = document.getElementById("mesa");

let reservas = JSON.parse(localStorage.getItem("reservas")) || [];

const totalMesas = 12;

/* CREAR OPCIONES DE MESAS */

for(let i = 1; i <= totalMesas; i++){

    let option = document.createElement("option");

    option.value = i;
    option.textContent = "Mesa " + i;

    selectMesa.appendChild(option);
}

/* MOSTRAR MESAS */

function renderMesas(){

    gridMesas.innerHTML = "";

    for(let i = 1; i <= totalMesas; i++){

        let ocupada = reservas.some(r => r.mesa == i);

        let div = document.createElement("div");

      div.innerHTML = `

    <img src="mesas - copia.pn" class="imgMesa">

    <h3>Mesa ${i}</h3>

    <p class="${ocupada ? 'ocupada' : 'libre'}">
        ${ocupada ? 'Reservada' : 'Disponible'}
    </p>

    <button onclick="seleccionarMesa(${i})">
        Reservar
    </button>

`;
        gridMesas.appendChild(div);
    }
}

/* SELECCIONAR MESA */

function seleccionarMesa(numero){

    selectMesa.value = numero;
}

/* GUARDAR RESERVA */

function guardarReserva(){

    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const correo = document.getElementById("correo").value;
    const personas = document.getElementById("personas").value;
    const fecha = document.getElementById("fecha").value;
    const mesa = document.getElementById("mesa").value;
    const comentario = document.getElementById("comentario").value;

    if(nombre == "" || telefono == "" || fecha == "" || mesa == ""){

        alert("Completa los campos");

        return;
    }

    let existe = reservas.some(r => r.mesa == mesa);

    if(existe){

        alert("La mesa ya está reservada");

        return;
    }

    let reserva = {

        id: Date.now(),

        nombre,
        telefono,
        correo,
        personas,
        fecha,
        mesa,
        comentario
    };

    reservas.push(reserva);

    localStorage.setItem(
        "reservas",
        JSON.stringify(reservas)
    );

    limpiarCampos();

    renderMesas();

    renderReservas();
}

/* MOSTRAR RESERVAS */

function renderReservas(){

    listaReservas.innerHTML = "";

    reservas.forEach(reserva => {

        let card = document.createElement("div");

        card.classList.add("tarjeta");

        card.innerHTML = `

            <h3>Mesa ${reserva.mesa}</h3>

            <p><b>Cliente:</b> ${reserva.nombre}</p>

            <p><b>Teléfono:</b> ${reserva.telefono}</p>

            <p><b>Correo:</b> ${reserva.correo}</p>

            <p><b>Personas:</b> ${reserva.personas}</p>

            <p><b>Fecha:</b> ${reserva.fecha}</p>

            <p><b>Comentario:</b> ${reserva.comentario}</p>

            <button onclick="eliminarReserva(${reserva.id})">
                Cancelar
            </button>

        `;

        listaReservas.appendChild(card);

    });

}

/* ELIMINAR */

function eliminarReserva(id){

    reservas = reservas.filter(r => r.id != id);

    localStorage.setItem(
        "reservas",
        JSON.stringify(reservas)
    );

    renderMesas();

    renderReservas();
}

/* LIMPIAR */

function limpiarCampos(){

    document.getElementById("nombre").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("personas").value = "";
    document.getElementById("fecha").value = "";
    document.getElementById("mesa").value = "";
    document.getElementById("comentario").value = "";
}

/* INICIAR */

renderMesas();

renderReservas();