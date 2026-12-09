

// ======================================
//        BOTON VOLVER AL HOME
// ======================================

const contenedorBoton = document.createElement("div");
contenedorBoton.id = "contenedorBoton";
document.body.appendChild(contenedorBoton);


const botonVolver = document.createElement("button");
botonVolver.textContent = "Volver al inicio";
botonVolver.className = "btnVolver";
contenedorBoton.appendChild(botonVolver);

//* Creo un contenedor principal

const divPrincipal = document.createElement("div");

divPrincipal.id = "divPrincipal";

document.body.appendChild(divPrincipal);

//* Creo titulo

const titulo = document.createElement("h1");

titulo.textContent = "Sistema universitario";

divPrincipal.appendChild(titulo);

//* Creo menú

const menu = document.createElement("nav");

divPrincipal.appendChild(menu);


// *Creo botón de alumnos

const botonCrearALumnos = document.createElement("button");

botonCrearALumnos.textContent = "Crear alumno";

menu.appendChild(botonCrearALumnos);


//* Creo sección de alumnos (la tablita donde se van a mostrar los detalles)

// Section: es como un div, pero más específico. Una sección temática de la página.

const seccionAlumnos = document.createElement("section");

divPrincipal.appendChild(seccionAlumnos);

// -- Ahora le creo un título

const subtitulo = document.createElement("h2");

subtitulo.textContent = "Alumnos";

seccionAlumnos.appendChild(subtitulo);

// -- Agora la tabla

const tabla = document.createElement("table");

seccionAlumnos.appendChild(tabla);

// -- Creamos la cabecera de la tabla 

const thead = document.createElement("thead");

tabla.appendChild(thead);

// -- Fila de cabecera

const filaCabecera = document.createElement("tr");

thead.appendChild(filaCabecera);

// -- Ahora agregamos tres columnas
// -- ...Columna nombre

const thNombre = document.createElement("th");

thNombre.textContent = "Nombre";

filaCabecera.appendChild(thNombre);

// -- ...Columna edad

const thEdad = document.createElement("th");

thEdad.textContent = "Edad";

filaCabecera.appendChild(thEdad);

// -- Columna acciones

const thAccion = document.createElement("th");

thAccion.textContent = "Acciones";

filaCabecera.appendChild(thAccion);

// -- Agregamos el tbody, donde van los datos
// -- estarán vacíos, después los rellena el backend.


const tbody = document.createElement("tbody"); 

tabla.appendChild(tbody);


/* ---------------- */
/* HARDCOAMOS DATOS */// --> Incorporamos backend
/* ---------------- */

// Agrego el fetch que va a traer los alumnos:
// ( para poder trabajar con los datos obtenidos fuera del fetch, lo hacemos con async await)
// el datos del return es una promise, necesitamos que se resuelva con un then o con un await y para poder usar
//el await se usa la fn mostrarAlumnos, pero si haciamos console.log(datos) dentro de obtenerAlumnos()
//nos ahorrabamos la fn mostrarAlumnos, pero las dejamos en dos fn distintas xq hacen dos cosas distintas.
async function obtenerAlumnos() {

    const respuesta = await fetch("http://127.0.0.1:3000/alumnos");

    const datos = await respuesta.json();

    return datos;
}

async function mostrarAlumnos() {
    const alumnos = await obtenerAlumnos();

    // Limpiamos la tabla antes de volver a cargar los datos
    tbody.innerHTML = "";

    for (let alumno of alumnos) {

        const filaUno = document.createElement("tr");
        tbody.appendChild(filaUno);

        const tdNombre = document.createElement("td");
        tdNombre.textContent = alumno.nombre;
        filaUno.appendChild(tdNombre);

        const tdEdad = document.createElement("td");
        tdEdad.textContent = alumno.edad;
        filaUno.appendChild(tdEdad);

        // Acciones
        const tdAcciones = document.createElement("td");
        tdAcciones.className = "acciones";
        filaUno.appendChild(tdAcciones);

        // Botón editar
        const botonEditar = document.createElement("button");
        botonEditar.textContent = "Editar";
        tdAcciones.appendChild(botonEditar);

        botonEditar.addEventListener("click", () => {
            mostrarFormularioAlumno(alumno);
        });

        // Botón eliminar
        // Botón eliminar
const botonEliminar = document.createElement("button");
botonEliminar.textContent = "Eliminar";
tdAcciones.appendChild(botonEliminar);

botonEliminar.addEventListener("click", async () => {

    const confirmar = confirm(`¿Estás segura de que querés eliminar a ${alumno.nombre}?`);

    if (!confirmar) {
        return;
    }

    try {
        const respuesta = await fetch(`http://127.0.0.1:3000/alumnos/${alumno.id_alumno}`, {
            method: "DELETE"
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            alert(resultado.mensaje || "No se pudo eliminar el alumno");
            return;
        }

        alert("Alumno eliminado correctamente");

        await mostrarAlumnos();

    } catch (error) {
        console.error("Error al eliminar alumno:", error);
        alert("Error al conectar con el servidor");
    }

});
    }
}

mostrarAlumnos();


//! evento para el botón de crear alumno

//!primero: function mosrarFormulario

function mostrarFormularioAlumno(alumno) {

    // Verificamos si ya existe un formulario
    const formularioExistente = document.getElementById("formularioAlumno");

    if (formularioExistente) {
        formularioExistente.remove();
    }

    // Creamos el formulario
    const formulario = document.createElement("form");
    formulario.id = "formularioAlumno";
    divPrincipal.appendChild(formulario);

    // Título
    const tituloFormulario = document.createElement("h2");

    if (alumno) {
        tituloFormulario.textContent = "Editar alumno";
    } else {
        tituloFormulario.textContent = "Crear alumno";
    }

    formulario.appendChild(tituloFormulario);

    // Campo nombre
    const inputNombre = document.createElement("input");
    inputNombre.placeholder = "Nombre del alumno";
    inputNombre.required = true;
    formulario.appendChild(inputNombre);

    // Campo edad
    const inputEdad = document.createElement("input");
    inputEdad.placeholder = "Edad";
    inputEdad.type = "number";
    inputEdad.required = true;
    formulario.appendChild(inputEdad);

    // Si estamos editando, completamos los campos
    if (alumno) {
        inputNombre.value = alumno.nombre;
        inputEdad.value = alumno.edad;
    }

    // Botón guardar
    const botonGuardar = document.createElement("button");
    botonGuardar.textContent = "Guardar alumno";
    botonGuardar.type = "submit";
    formulario.appendChild(botonGuardar);

    // Evitamos que el formulario recargue la página
    formulario.addEventListener("submit", async function(event) {
    event.preventDefault();

    const datosAlumno = {
        nombre: inputNombre.value,
        edad: Number(inputEdad.value)
    };

    try {
        let respuesta;

        if (alumno) {
            // EDITAR alumno (PUT)
            respuesta = await fetch(`http://127.0.0.1:3000/alumnos/${alumno.id_alumno}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datosAlumno)
            });

        } else {
            // CREAR alumno (POST)
            respuesta = await fetch("http://127.0.0.1:3000/alumnos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datosAlumno)
            });
        }

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            alert(resultado.mensaje || "No se pudo guardar el alumno");
            return;
        }

        if (alumno) {
            alert("Alumno actualizado correctamente");
        } else {
            alert("Alumno creado correctamente");
        }

        formulario.remove();

        await mostrarAlumnos();

    } catch (error) {
        console.error("Error al guardar alumno:", error);
        alert("Error al conectar con el servidor");
    }
});

    formulario.scrollIntoView({ behavior: "smooth", block: "end" });
}

//! usamos la función en el evento:

//botonCrearALumnos.addEventListener("click" , mostrarFormularioAlumno);
botonCrearALumnos.addEventListener("click", () => mostrarFormularioAlumno());

//! Evento botón para volver al inicio

botonVolver.addEventListener("click", function(){
window.location.href = "index.html";
});













