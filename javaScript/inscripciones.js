// ======================================
//              FUNCIONES
// ======================================

// Función para crear divs

function crearDivs(idNombre) {

    const div = document.createElement("div");

    div.id = idNombre;

    return div;
}


// Función para crear textos h1

function crearTextoh1(idNombre) {

    const textoh1 = document.createElement("h1");

    textoh1.id = idNombre;

    return textoh1;
}


// Función para crear textos h2

function crearTextoh2(idNombre) {

    const textoh2 = document.createElement("h2");

    textoh2.id = idNombre;

    return textoh2;
}


// Función para crear botones

function crearBoton(idNombre) {

    const boton = document.createElement("button");

    boton.id = idNombre;

    return boton;
}


// Función para crear inputs

function crearInput(idNombre) {

    const input = document.createElement("input");

    input.id = idNombre;

    return input;
}


// Función para crear formularios

function crearForm(idNombre) {

    const formulario = document.createElement("form");

    formulario.id = idNombre;

    return formulario;
}


// Función para crear columnas de la tabla

function crearColumnaCabecera(idNombre) {

    const th = document.createElement("th");

    th.id = idNombre;

    return th;
}


// Función para crear columnas del cuerpo

function crearColumnaTbody(idNombre) {

    const td = document.createElement("td");

    td.id = idNombre;

    return td;
}

// ======================================
//        BOTON VOLVER AL HOME
// ======================================

const contenedorBoton = document.createElement("div");
contenedorBoton.id = "contenedorBoton";
document.body.appendChild(contenedorBoton);


const botonVolver = crearBoton("btnVolver");
botonVolver.textContent = "Volver al inicio";
contenedorBoton.appendChild(botonVolver);

// ======================================
//        CONTENEDOR PRINCIPAL
// ======================================

const divPrincipal = crearDivs("divPrincipal");

document.body.appendChild(divPrincipal);


// ======================================
//              TÍTULO
// ======================================

const tituloPrincipal = crearTextoh1("tituloPrincipal");

tituloPrincipal.textContent = "Sistema universitario";

divPrincipal.appendChild(tituloPrincipal);


// ======================================
//        BOTÓN CREAR INSCRIPCIÓN
// ======================================

const botonCrearInscripcion = crearBoton("botonCrear");

botonCrearInscripcion.textContent = "Crear inscripción";

divPrincipal.appendChild(botonCrearInscripcion);


// ======================================
//             SUBTÍTULO
// ======================================

const subtitulo = crearTextoh2("subtituloInscripciones");

subtitulo.textContent = "Inscripciones";

divPrincipal.appendChild(subtitulo);


// ======================================
//              SECCIÓN
// ======================================

const seccionInscripciones = document.createElement("section");

divPrincipal.appendChild(seccionInscripciones);


// ======================================
//               TABLA
// ======================================


const tabla = document.createElement("table");

seccionInscripciones.appendChild(tabla);


// ======================================
//             CABECERA
// ======================================

const thead = document.createElement("thead");

tabla.appendChild(thead);


const filaCabecera = document.createElement("tr");

thead.appendChild(filaCabecera);


// Alumno

const alumno = crearColumnaCabecera("alumno");

alumno.textContent = "Alumno";

filaCabecera.appendChild(alumno);


// Materia

const materia = crearColumnaCabecera("materia");

materia.textContent = "Materia";

filaCabecera.appendChild(materia);


// Fecha

const fecha = crearColumnaCabecera("fecha");

fecha.textContent = "Fecha de inscripción";

filaCabecera.appendChild(fecha);


// Año

const anio = crearColumnaCabecera("anio");

anio.textContent = "Año de cursada";

filaCabecera.appendChild(anio);


// Acciones

const acciones = crearColumnaCabecera("acciones");

acciones.textContent = "Acciones";

filaCabecera.appendChild(acciones);


// ======================================
//               TBODY
// ======================================

const tbody = document.createElement("tbody");

tabla.appendChild(tbody);

 //* GET */


// ======================================
//       OBTENER INSCRIPCIONES
// ======================================

async function obtenerInscripciones() {

    const respuesta = await fetch("http://localhost:3000/inscripciones");

    const inscripciones = await respuesta.json();

    return inscripciones;

}


// ======================================
//       MOSTRAR INSCRIPCIONES
// ======================================

async function mostrarInscripciones() {

    const inscripciones = await obtenerInscripciones();

    inscripciones.sort((a, b) => a.id_inscripcion - b.id_inscripcion);

    // Limpiamos el tbody antes de cargar los datos
    tbody.innerHTML = "";

    // Recorremos las inscripciones recibidas
    for (let inscripcion of inscripciones) {

        // Extraemos los datos
        const idInscripcion = inscripcion.id_inscripcion;
        const nombreAlumno = inscripcion.alumno;
        const nombreMateria = inscripcion.materia;
        const fechaInscripcion = new Date(inscripcion.fecha).toLocaleDateString("es-AR");
        const anioCursada = inscripcion.anio_cursada;


        // Creamos una fila
        const fila = document.createElement("tr");


        // Columna alumno
        const columnaAlumno = crearColumnaTbody("columnaAlumno");

        columnaAlumno.textContent = nombreAlumno;

        fila.appendChild(columnaAlumno);


        // Columna materia
        const columnaMateria = crearColumnaTbody("columnaMateria");

        columnaMateria.textContent = nombreMateria;

        fila.appendChild(columnaMateria);


        // Columna fecha
        const columnaFecha = crearColumnaTbody("columnaFecha");

        columnaFecha.textContent = fechaInscripcion;

        fila.appendChild(columnaFecha);


        // Columna año
        const columnaAnio = crearColumnaTbody("columnaAnio");

        columnaAnio.textContent = anioCursada;

        fila.appendChild(columnaAnio);


        // Columna acciones
        const columnaAcciones = crearColumnaTbody("columnaAcciones");

        columnaAcciones.className = "acciones";

        fila.appendChild(columnaAcciones);


        // Botón editar
        const botonEditar = crearBoton("botonEditar");

        botonEditar.textContent = "Editar";

        columnaAcciones.appendChild(botonEditar);

        botonEditar.addEventListener("click", function() {
        crearFormularioEdicion(inscripcion);
        });


        // Botón eliminar
        const botonEliminar = crearBoton("botonEliminar");

        botonEliminar.textContent = "Eliminar";

        columnaAcciones.appendChild(botonEliminar);

        botonEliminar.addEventListener("click", function() {
        eliminarInscripcion(idInscripcion);
        });


        // Agregamos la fila al tbody
        tbody.appendChild(fila);

    }

}



 // ======================================
 //       ELIMINAR INSCRIPCIÓN
 // ======================================

async function eliminarInscripcion(idInscripcion) {

    // Pedimos confirmación antes de eliminar
    const confirmar = confirm("¿Estás seguro de que deseas eliminar esta inscripción?");

    if (!confirmar) {
        return;
    }


    try {

        // Enviamos la petición DELETE
        const respuesta = await fetch(`http://localhost:3000/inscripciones/${idInscripcion}`, {

            method: "DELETE"

        });


        const resultado = await respuesta.json();


        if (!respuesta.ok) {

            throw new Error(resultado.mensaje);

        }


        alert(resultado.mensaje);

        // Actualizamos la tabla
        mostrarInscripciones();


    } catch (error) {

        alert(error.message);

    }

}



// ======================================
//       CARGAR INSCRIPCIONES
// ======================================

mostrarInscripciones();


//*************************** */


 // ======================================
 //          TRAER ALUMNOS
 // ======================================

async function traerAlumnos() {

    const respuesta = await fetch("http://localhost:3000/alumnos");

    const alumnos = await respuesta.json();

    return alumnos;

}


// ======================================
 //          TRAER MATERIAS
 // ======================================

async function traerMaterias() {

    const respuesta = await fetch("http://localhost:3000/materias");

    const materias = await respuesta.json();

    return materias;

}





// ======================================
//       FUNCIÓN PARA CREAR FORMULARIO
// ======================================

function crearFormulario() {

    // Verificamos si ya existe el formulario
    const formularioExistente = document.getElementById("formularioInscripcion");

    // Si ya existe, terminamos la función
    if (formularioExistente) {
        return;
    }


    // Creamos el formulario
    const formulario = crearForm("formularioInscripcion");

    divPrincipal.appendChild(formulario);


    // Título del formulario
    const tituloFormulario = crearTextoh2("tituloFormulario");

    tituloFormulario.textContent = "Crear inscripción";

    formulario.appendChild(tituloFormulario);


    // ======================================
    //              SELECT ALUMNOS
    // ======================================

    async function mostrarAlumnos() {

    const selectAlumnos = document.createElement("select");

    selectAlumnos.id = "selectAlumnos";

    formulario.appendChild(selectAlumnos);

    const alumnos = await traerAlumnos();

    const opcionInicial = document.createElement("option");

    opcionInicial.value = "";

    opcionInicial.textContent = "Seleccione un alumno";

    selectAlumnos.appendChild(opcionInicial);


    for (let alumno of alumnos) {

        const nombreAlumno = alumno.nombre;
        const idAlumno = alumno.id_alumno;

        const opcion = document.createElement("option");

        opcion.value = idAlumno;
        opcion.textContent = nombreAlumno;

        selectAlumnos.appendChild(opcion);

    }

}
    mostrarAlumnos();


    // ======================================
    //              SELECT MATERIAS
    // ======================================

    async function mostrarMaterias() {

        const selectMaterias = document.createElement("select");

        selectMaterias.id = "selectMaterias";

        formulario.appendChild(selectMaterias);

        const materias = await traerMaterias();

        

        const opcionInicial = document.createElement("option");

        opcionInicial.value = "";

        opcionInicial.textContent = "Seleccione una materia";

        selectMaterias.appendChild(opcionInicial);


        for (let materia of materias) {

            const nombreMateria = materia.nombre;

            const idMateria = materia.id_materia;

            const opcion = document.createElement("option");

            opcion.value = idMateria;

            opcion.textContent = nombreMateria;

            selectMaterias.appendChild(opcion);

        }

        

    }

    mostrarMaterias();


    // ======================================
    //              INPUT FECHA
    // ======================================

    const inputFecha = crearInput("inputFecha");

    inputFecha.type = "date";

    formulario.appendChild(inputFecha);


    // ======================================
    //              INPUT AÑO
    // ======================================

    const inputAnio = crearInput("inputAnio");

    inputAnio.type = "number";

    inputAnio.placeholder = "Año de cursada";

    formulario.appendChild(inputAnio);


    // ======================================
    //              BOTÓN GUARDAR
    // ======================================

    const botonGuardar = crearBoton("botonGuardar");

    botonGuardar.textContent = "Guardar inscripción";

    botonGuardar.type = "button";

    formulario.appendChild(botonGuardar);


    formulario.scrollIntoView({ behavior: "smooth", block: "end" });


botonGuardar.addEventListener("click", async function() {

    // Obtenemos los valores del formulario
    const idAlumno = selectAlumnos.value;
    const idMateria = selectMaterias.value;
    const fecha = inputFecha.value;
    const anioCursada = inputAnio.value;


    // Validamos que no haya campos vacíos
    if (!idAlumno || !idMateria || !fecha || !anioCursada) {

        alert("Completa todos los campos");

        return;

    }


    // Creamos el objeto con los datos
    const datosInscripcion = {

        id_alumno: idAlumno,
        id_materia: idMateria,
        fecha: fecha,
        anio_cursada: anioCursada

    };


    try {

        // Enviamos los datos al backend
        const respuesta = await fetch("http://localhost:3000/inscripciones", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(datosInscripcion)

        });


        const resultado = await respuesta.json();

        if (!respuesta.ok) {

            throw new Error(resultado.mensaje);

        }


        alert(resultado.mensaje);

        formulario.remove();

        mostrarInscripciones();


    } catch (error) {

        alert(error.message);

    }

});


}




// ======================================
//    FUNCIÓN PARA EDITAR INSCRIPCIÓN
// ======================================

async function crearFormularioEdicion(inscripcion) {

    // Verificamos si ya existe el formulario
    const formularioExistente = document.getElementById("formularioEdicion");

    if (formularioExistente) {
        return;
    }


    // Creamos el formulario
    const formulario = crearForm("formularioEdicion");

    divPrincipal.appendChild(formulario);


    // Título
    const tituloFormulario = crearTextoh2("tituloFormularioEdicion");

    tituloFormulario.textContent = "Editar inscripción";

    formulario.appendChild(tituloFormulario);


    // ======================================
    //              SELECT ALUMNOS
    // ======================================

    const selectAlumnos = document.createElement("select");

    selectAlumnos.id = "selectAlumnos";

    formulario.appendChild(selectAlumnos);


    const opcionInicialAlumno = document.createElement("option");

    opcionInicialAlumno.value = "";

    opcionInicialAlumno.textContent = "Seleccione un alumno";

    selectAlumnos.appendChild(opcionInicialAlumno);


    // ======================================
    //              SELECT MATERIAS
    // ======================================

    const selectMaterias = document.createElement("select");

    selectMaterias.id = "selectMaterias";

    formulario.appendChild(selectMaterias);


    const opcionInicialMateria = document.createElement("option");

    opcionInicialMateria.value = "";

    opcionInicialMateria.textContent = "Seleccione una materia";

    selectMaterias.appendChild(opcionInicialMateria);


    // ======================================
    //       CARGAR ALUMNOS Y MATERIAS
    // ======================================

    const alumnos = await traerAlumnos();

    const materias = await traerMaterias();


    for (let alumno of alumnos) {

        const opcion = document.createElement("option");

        opcion.value = alumno.id_alumno;

        opcion.textContent = alumno.nombre;

        selectAlumnos.appendChild(opcion);

    }


    for (let materia of materias) {

        const opcion = document.createElement("option");

        opcion.value = materia.id_materia;

        opcion.textContent = materia.nombre;

        selectMaterias.appendChild(opcion);

    }


    // ======================================
    //       SELECCIONAR DATOS ACTUALES
    // ======================================

    const alumnoActual = alumnos.find(function(alumno) {
        return alumno.nombre === inscripcion.alumno;
    });


    const materiaActual = materias.find(function(materia) {
        return materia.nombre === inscripcion.materia;
    });


    if (!alumnoActual || !materiaActual) {

        formulario.remove();

        alert("No se pudieron identificar el alumno o la materia de esta inscripción.");

        return;

    }


    selectAlumnos.value = alumnoActual.id_alumno;

    selectMaterias.value = materiaActual.id_materia;


    // ======================================
    //              INPUT FECHA
    // ======================================

    const inputFecha = crearInput("inputFechaEdicion");

    inputFecha.type = "date";

    inputFecha.value = inscripcion.fecha.substring(0, 10);

    formulario.appendChild(inputFecha);


    // ======================================
    //              INPUT AÑO
    // ======================================

    const inputAnio = crearInput("inputAnioEdicion");

    inputAnio.type = "number";

    inputAnio.placeholder = "Año de cursada";

    inputAnio.value = inscripcion.anio_cursada;

    formulario.appendChild(inputAnio);


    // ======================================
    //              BOTÓN GUARDAR
    // ======================================

    const botonGuardar = crearBoton("botonGuardarEdicion");

    botonGuardar.textContent = "Guardar cambios";

    botonGuardar.type = "button";

    formulario.appendChild(botonGuardar);


    // Scroll automático hacia el formulario
    formulario.scrollIntoView({
        behavior: "smooth",
        block: "end"
    });


    // ======================================
    //                EVENTO PUT
    // ======================================

    botonGuardar.addEventListener("click", async function() {

        const idAlumno = selectAlumnos.value;

        const idMateria = selectMaterias.value;

        const fecha = inputFecha.value;

        const anioCursada = inputAnio.value;


        // Validamos los campos
        if (!idAlumno || !idMateria || !fecha || !anioCursada) {

            alert("Completa todos los campos");

            return;

        }


        // Creamos el objeto con los datos
        const datosInscripcion = {

            id_alumno: Number(idAlumno),

            id_materia: Number(idMateria),

            fecha: fecha,

            anio_cursada: Number(anioCursada)

        };


        try {

            const respuesta = await fetch(
                `http://localhost:3000/inscripciones/${inscripcion.id_inscripcion}`,
                {

                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(datosInscripcion)

                }
            );


            const resultado = await respuesta.json();


            if (!respuesta.ok) {

                throw new Error(resultado.mensaje);

            }


            alert(resultado.mensaje);

            formulario.remove();

            mostrarInscripciones();


        } catch (error) {

            alert(error.message);

        }

    });

}



// ======================================
//               EVENTO
// ======================================

botonCrearInscripcion.addEventListener(
    "click",
    crearFormulario
);

//! Evento botón para volver al inicio

botonVolver.addEventListener("click", function(){
window.location.href = "index.html";
});