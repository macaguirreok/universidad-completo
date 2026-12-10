
// Función para crear divs

function crearDivs(idNombre){

    const div = document.createElement("div");
    div.id = idNombre;
    return div;

}

// Función para crear texto h1

function crearTextoh1(idNombre){

    const textoh1 = document.createElement("h1");
    textoh1.id = idNombre;
    return textoh1;
}

// Función para crear texto h2

function crearTextoh2(idNombre){

    const textoh2 = document.createElement("h2");
    textoh2.id = idNombre;
    return textoh2;
}

// Función para crear botón

function crearBoton(idNombre){

    const boton = document.createElement("button");
    boton.id = idNombre;
    return boton;
}

// No voy a hacer todavía a table como function

// Función para crear form

function crearForm(idNombre){

    const form = document.createElement("form");
    form.id = idNombre;
    return form;
}

// Función para crear input

function crearInput(idNombre){

    const input = document.createElement("input");
    input.id = idNombre;
    return input;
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


//** Arrancamos con el primer div */

const divPrincipal = crearDivs("divPrincipal");
document.body.appendChild(divPrincipal);

const textoPrincipal = crearTextoh1("SistUniv");
textoPrincipal.textContent = "Sistema universitario";
// Lo agregamos al divPrincipal
divPrincipal.appendChild(textoPrincipal);

// Creamos el botón de crear materia

const botonCrearProf = crearBoton("botonCrear");
botonCrearProf.textContent = "Crear Materia";
divPrincipal.appendChild(botonCrearProf);

// Creo subtitulo h2, Materias

const Textoh2 = crearTextoh2("textoSubtit");
Textoh2.textContent = "Materias";
divPrincipal.appendChild(Textoh2);

// Creo sección materias para poner la tabla

//*crea una sección, para agrupar lo de las materias

const seccionProfesores = document.createElement("section");
divPrincipal.appendChild(seccionProfesores);

const tabla = document.createElement("table");
seccionProfesores.appendChild(tabla);

const cabeceraTabla = document.createElement("thead");
tabla.appendChild(cabeceraTabla);

const filaCabecera = document.createElement("tr");
cabeceraTabla.appendChild(filaCabecera);

// Función para crear columnas (th) en la filaCabecera

function crearColumnaCabecera(idNombre){

    const th = document.createElement("th");
    th.id = idNombre;
    return th;
}

const nombreProfesor = crearColumnaCabecera("nombreMateria");
nombreProfesor.textContent = "Materia";
filaCabecera.appendChild(nombreProfesor);

const materia = crearColumnaCabecera("columnaMateria");
materia.textContent = "Profesor";
filaCabecera.appendChild(materia);

const acciones = crearColumnaCabecera("acciones");
acciones.textContent = "Acciones";
filaCabecera.appendChild(acciones);

//creo el tbody

const tbody = document.createElement("tbody");
tabla.appendChild(tbody);

//* Acá tengo que crear todo dinamicamente ---------------------------------------------

//* Primero hago el fetch:
/*
fetch("http://localhost:3000/materias")
.then(resultados => resultados.json())
.then( datos => {
    console.log(datos)
}); */

async function obtenerAlumnos(){

    const resultado = await fetch("http://localhost:3000/materias");

    const datos = await (resultado).json();

    return datos;
}

obtenerAlumnos();

//* Ahora, creo las tablas dinámicamente para hacer el get

async function mostrarAlumnos(){

    const materias = await obtenerAlumnos(); //es un array de objetos

    for ( let materia of materias){

        const nombreMateria = materia.nombre;

        const nombreProfesor = materia.nombre_profesor;

        // Lo imprime al hacer f12:
        //console.log( nombreMateria , nombreProfesor);

        const tr = document.createElement("tr");

        tbody.appendChild(tr);

        //*** Datos traidos de la bd */

        // Función para crear columnas (td) en la filaCabecera

        function crearColumnaTbody(idNombre){

            const td = document.createElement("td");
            td.id = idNombre;
            return td;
        }

        const nombreHCMateria = crearColumnaTbody("HCnombreMateria");
        nombreHCMateria.textContent = nombreMateria;
        tr.appendChild(nombreHCMateria);

        const nombreHCprofesor = crearColumnaTbody("HCnombreProfesor");
        nombreHCprofesor.textContent = nombreProfesor;
        tr.appendChild(nombreHCprofesor);

        const accionesHC = crearColumnaTbody("HCacciones");
        accionesHC.className = "acciones";
        tr.appendChild(accionesHC);

        //creo los dos botones que van en acciones

        const botonEditar = crearBoton("btnEditar");
        botonEditar.textContent = "Editar";
        accionesHC.appendChild(botonEditar);

        const botonEliminar = crearBoton("btnEliminar");
        botonEliminar.textContent = "Eliminar";
        accionesHC.appendChild(botonEliminar);
                
            }
        };

mostrarAlumnos();



//* Me falta la parte de abajo ahora, el FORM

function crearFormulario() {

    // Verificamos si ya existe el formulario
    const formularioExistente = document.getElementById("formu");

    // Si ya existe, terminamos la función
    if (formularioExistente) {
        return;
    }


    // Creamos el formulario
    const formulario = crearForm("formu");

    divPrincipal.appendChild(formulario);


    // Agregamos el título
    const titulo = crearTextoh2("CrearMateria");

    titulo.textContent = "Crear materia";

    formulario.appendChild(titulo);


    // Agregamos el input
    const input = crearInput("inputNombre");

    input.placeholder = "Nombre de la materia";

    formulario.appendChild(input);

    //* Acá intentmos crear el select -------------

    const select = document.createElement("select");

    const opcion1 = document.createElement("option");
    opcion1.value = "1"; //es para despues el id_profesor de la bd
    opcion1.textContent = "Juan Pérez"; //y este para el nombre del prof traido de la bd

    const opcion2 = document.createElement("option");
    opcion2.value = "2";
    opcion2.textContent = "Ana Gómez";

    // Agregar las opciones al select
    select.appendChild(opcion1);
    select.appendChild(opcion2);

    // Agregar el select al formulario
    formulario.appendChild(select);

    //* -- hasta acá -------------------------------


    // Agregamos el botón guardar
    const botonAgregar = crearBoton("guardar");

    botonAgregar.textContent = "Guardar materia";

    botonAgregar.type = "button";

    formulario.appendChild(botonAgregar);

}

// -- Eventos en el botón crear

botonCrearProf.addEventListener("click" , crearFormulario);

//! Evento botón para volver al inicio

botonVolver.addEventListener("click", function(){
window.location.href = "index.html";
});







