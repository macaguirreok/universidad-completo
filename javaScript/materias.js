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

const botonCrearMateria = crearBoton("botonCrear");
botonCrearMateria.textContent = "Crear Materia";
divPrincipal.appendChild(botonCrearMateria);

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


// ======================================
//        MOSTRAR UN ÚNICO FORMULARIO
// ======================================

function mostrarFormulario(formulario){

    const formularioExistente = document.getElementById("formu");

    if(formularioExistente){
        formularioExistente.remove();
    }

    divPrincipal.appendChild(formulario);

    requestAnimationFrame(() => {
    formulario.scrollIntoView({
        behavior: "smooth",
        block: "end"
    });
});
}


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

async function mostrarMaterias(){

    const materias = await obtenerAlumnos(); //es un array de objetos

     tbody.innerHTML = ""; // Elimina las filas anteriores

    for ( let materia of materias){

        const idMateria = materia.id_materia;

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

        //*creo los dos botones que van en acciones

        const botonEditar = crearBoton("btnEditar");
        botonEditar.textContent = "Editar";
        accionesHC.appendChild(botonEditar);

        const botonEliminar = crearBoton("btnEliminar");
        botonEliminar.textContent = "Eliminar";
        accionesHC.appendChild(botonEliminar);

        //*Acción put, del botón editar:

        botonEditar.addEventListener("click", function() {
        mostrarFormularioEditar(materia);
        });



        //* Acción del botón eliminar:

        botonEliminar.addEventListener("click", async function() {

    const confirmar = confirm("¿Estás segura de que querés eliminar esta materia?");

    if (!confirmar) {
        return;
    }

    try {

        const respuesta = await fetch(`http://localhost:3000/materias/${idMateria}`, {

            method: "DELETE"

        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.mensaje);
        }

        alert(resultado.mensaje);

        mostrarMaterias();

    } catch(error) {

        console.error(error);
        alert(error.message);

    }

});

            }
        };

mostrarMaterias();








//* Me falta la parte de abajo ahora, el FORM

function crearFormulario() {

    //* Acá voy a hacer un fetch para traer los profesores disponibles/existentes

    async function traerProfesores(){

        const respuesta = await fetch("http://localhost:3000/profesores");

        const datos = await respuesta.json();

        return datos;
        //console.log(datos);
    }

    //Si quisiera mostrar con el console.log de la fn, al hacer f12 en el navegador.
    //traerProfesores();


    // Creamos el formulario
    const formulario = crearForm("formu");

    mostrarFormulario(formulario);


    // Agregamos el título
    const titulo = crearTextoh2("CrearMateria");

    titulo.textContent = "Crear materia";

    formulario.appendChild(titulo);


    // Agregamos el input
    const input = crearInput("inputNombre");

    input.placeholder = "Nombre de la materia";

    formulario.appendChild(input);

    //* Acá creamos el select -------------

    //*Acá va a haber una fn para poder mostrar a los prof traidos, en el select

    async function mostrarProfesores(){

        const profesores = await traerProfesores();

         const select = document.createElement("select");

        for(let prof of profesores){

            //Profesores traidos de profesoresController, y no de materiasController, por eso
            //le puse nombreProfProf
            const nombreProfProf = prof.nombre;

            const idProfesor = prof.id_profesor;

            const opcion1 = document.createElement("option");
            opcion1.value = idProfesor; //es par el id_profesor de la bd
            opcion1.textContent = nombreProfProf; //y este para el nombre del prof traido de la bd

             // Agregar las opciones al select
              select.appendChild(opcion1);

              // Agregar el select al formulario
             formulario.appendChild(select);

        }


            // Agregamos el botón guardar
            const botonAgregar = crearBoton("guardar");

            botonAgregar.textContent = "Guardar materia";

            botonAgregar.type = "button";

            formulario.appendChild(botonAgregar);


              //????????????????????????????????????????????????????????????
             //?------ ---Agregamos función para el botón agregar----------
            //????????????????????????????????????????????????????????????


            botonAgregar.addEventListener("click", async function() {

            const nombre = input.value; //valor del input (con el nombre de la materia)
            const idProfesor = select.value; //valor del select (con el id del profesor, que justamente le..)
                                             //agregamos cuando hicimos el get a profesores, para ese select.

            //Acá, crea un objeto con los datos de la materia:                                 
            const datosMateria = {
                nombre: nombre,
                id_profesor: idProfesor
            };

          try {

           const respuesta = await fetch("http://127.0.0.1:3000/materias", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(datosMateria) //convierte a json, el objeto js

        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.mensaje);
        }

        alert(resultado.mensaje);

        formulario.remove();

        mostrarMaterias();

    } catch(error) {

        console.error(error);
        alert(error.message);

    }

});

    }

    mostrarProfesores();

}






// -- Eventos en el botón crear

botonCrearMateria.addEventListener("click" , crearFormulario);

//* Evento botón para volver al inicio

botonVolver.addEventListener("click", function(){
window.location.href = "index.html";
});






//* formulario de editar

async function mostrarFormularioEditar(materia) {

    // Creamos el formulario
    const formulario = crearForm("formu");

    mostrarFormulario(formulario);

    // Título
    const titulo = crearTextoh2("editarMateria");
    titulo.textContent = "Editar materia";
    formulario.appendChild(titulo);

    // Input con el nombre actual
    const input = crearInput("inputNombre");
    input.value = materia.nombre;
    formulario.appendChild(input);

    // Traemos los profesores
    const respuestaProfesores = await fetch("http://127.0.0.1:3000/profesores");
    const profesores = await respuestaProfesores.json();

    // Creamos el select
    const select = document.createElement("select");

    for (let prof of profesores) {

        const opcion = document.createElement("option");

        opcion.value = prof.id_profesor;
        opcion.textContent = prof.nombre;

        select.appendChild(opcion);
    }

    // Seleccionamos el profesor que ya tenía asignado
    select.value = String(materia.id_profesor);

    formulario.appendChild(select);

    // Botón guardar cambios
    const botonGuardar = crearBoton("guardarCambios");
    botonGuardar.textContent = "Guardar cambios";
    botonGuardar.type = "button";
    formulario.appendChild(botonGuardar);

    // Evento para modificar la materia
    botonGuardar.addEventListener("click", async function() {

        const nombre = input.value;
        const idProfesor = select.value;

        const datosMateria = {
            nombre: nombre,
            id_profesor: idProfesor
        };

        try {

            const respuesta = await fetch(`http://127.0.0.1:3000/materias/${materia.id_materia}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(datosMateria)

            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(resultado.mensaje);
            }

            alert(resultado.mensaje);

            formulario.remove();

            mostrarMaterias();

        } catch(error) {

            console.error(error);
            alert(error.message);

        }

    });

}


// ======================================
//        BOTON VOLVER AL HOME
// ======================================

botonVolver.addEventListener("click", function(){

    window.location.href = "index.html";

});