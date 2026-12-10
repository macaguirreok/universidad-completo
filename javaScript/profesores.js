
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
botonVolver.type = "button";
contenedorBoton.appendChild(botonVolver);


// ======================================
//        DIV PRINCIPAL
// ======================================

const divPrincipal = crearDivs("divPrincipal");
document.body.appendChild(divPrincipal);

const textoPrincipal = crearTextoh1("SistUniv");
textoPrincipal.textContent = "Sistema universitario";
divPrincipal.appendChild(textoPrincipal);

const botonCrearProfesor = crearBoton("botonCrear");
botonCrearProfesor.textContent = "Crear Profesor";
botonCrearProfesor.type = "button";
divPrincipal.appendChild(botonCrearProfesor);

const Textoh2 = crearTextoh2("textoSubtit");
Textoh2.textContent = "Profesores";
divPrincipal.appendChild(Textoh2);


// ======================================
//        TABLA DE PROFESORES
// ======================================

const seccionProfesores = document.createElement("section");
divPrincipal.appendChild(seccionProfesores);

const tabla = document.createElement("table");
seccionProfesores.appendChild(tabla);

const cabeceraTabla = document.createElement("thead");
tabla.appendChild(cabeceraTabla);

const filaCabecera = document.createElement("tr");
cabeceraTabla.appendChild(filaCabecera);

function crearColumnaCabecera(idNombre){

    const th = document.createElement("th");
    th.id = idNombre;
    return th;
}

const nombreProfesor = crearColumnaCabecera("nombreProfesor");
nombreProfesor.textContent = "Profesor";
filaCabecera.appendChild(nombreProfesor);

const acciones = crearColumnaCabecera("acciones");
acciones.textContent = "Acciones";
filaCabecera.appendChild(acciones);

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


// ======================================
//        GET: OBTENER PROFESORES
// ======================================

async function obtenerProfesores(){

    const resultado = await fetch("http://localhost:3000/profesores");

    const datos = await resultado.json();

    return datos;
}


// ======================================
//        MOSTRAR PROFESORES
// ======================================

async function mostrarProfesores(){

    const profesores = await obtenerProfesores();

    tbody.innerHTML = "";

    for (let profesor of profesores){

        const idProfesor = profesor.id_profesor;
        const nombreProfesor = profesor.nombre;

        const tr = document.createElement("tr");
        tbody.appendChild(tr);

        function crearColumnaTbody(idNombre){

            const td = document.createElement("td");
            td.id = idNombre;
            return td;
        }

        const nombreHCProfesor = crearColumnaTbody("HCnombreProfesor");
        nombreHCProfesor.textContent = nombreProfesor;
        tr.appendChild(nombreHCProfesor);

        const accionesHC = crearColumnaTbody("HCacciones");
        accionesHC.className = "acciones";
        tr.appendChild(accionesHC);

        const botonEditar = crearBoton("btnEditar");
        botonEditar.textContent = "Editar";
        botonEditar.type = "button";
        accionesHC.appendChild(botonEditar);

        const botonEliminar = crearBoton("btnEliminar");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.type = "button";
        accionesHC.appendChild(botonEliminar);


        // ======================================
        //        PUT: BOTON EDITAR
        // ======================================

        botonEditar.addEventListener("click", function() {

            mostrarFormularioEditar(profesor);

        });


        // ======================================
        //        DELETE: BOTON ELIMINAR
        // ======================================

        botonEliminar.addEventListener("click", async function() {

            const confirmar = confirm("¿Estás segura de que querés eliminar este profesor?");

            if (!confirmar) {
                return;
            }

            try {

                const respuesta = await fetch(`http://localhost:3000/profesores/${idProfesor}`, {

                    method: "DELETE"

                });

                const resultado = await respuesta.json().catch(() => ({}));

                if (!respuesta.ok) {
                    throw new Error(resultado.mensaje || "No se pudo eliminar el profesor.");
                }

                alert(resultado.mensaje || "Profesor eliminado correctamente.");

                await mostrarProfesores();

            } catch(error) {

                console.error(error);
                alert(error.message);

            }

        });

    }

}

mostrarProfesores();


// ======================================
//        POST: CREAR PROFESOR
// ======================================

function crearFormulario() {

    const formulario = crearForm("formu");

    const titulo = crearTextoh2("CrearProfesor");
    titulo.textContent = "Crear profesor";
    formulario.appendChild(titulo);

    const input = crearInput("inputNombre");
    input.placeholder = "Nombre del profesor";
    formulario.appendChild(input);

    const botonAgregar = crearBoton("guardar");
    botonAgregar.textContent = "Guardar profesor";
    botonAgregar.type = "button";
    formulario.appendChild(botonAgregar);

    botonAgregar.addEventListener("click", async function() {

        const nombre = input.value;

        const datosProfesor = {
            nombre: nombre
        };

        try {

            const respuesta = await fetch("http://localhost:3000/profesores", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(datosProfesor)

            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(resultado.mensaje);
            }

            alert(resultado.mensaje);

            formulario.remove();

            mostrarProfesores();

        } catch(error) {

            console.error(error);
            alert(error.message);

        }

    });

    mostrarFormulario(formulario);

}

botonCrearProfesor.addEventListener("click", crearFormulario);


// ======================================
//        PUT: EDITAR PROFESOR
// ======================================

async function mostrarFormularioEditar(profesor) {

    const formulario = crearForm("formu");

    const titulo = crearTextoh2("editarProfesor");
    titulo.textContent = "Editar profesor";
    formulario.appendChild(titulo);

    const input = crearInput("inputNombre");
    input.value = profesor.nombre;
    formulario.appendChild(input);

    const botonGuardar = crearBoton("guardarCambios");
    botonGuardar.textContent = "Guardar cambios";
    botonGuardar.type = "button";
    formulario.appendChild(botonGuardar);

    botonGuardar.addEventListener("click", async function() {

        const nombre = input.value;

        const datosProfesor = {
            nombre: nombre
        };

        try {

            const respuesta = await fetch(`http://localhost:3000/profesores/${profesor.id_profesor}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(datosProfesor)

            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(resultado.mensaje);
            }

            alert(resultado.mensaje);

            formulario.remove();

            mostrarProfesores();

        } catch(error) {

            console.error(error);
            alert(error.message);

        }

    });

    mostrarFormulario(formulario);

}


// ======================================
//        BOTON VOLVER AL HOME
// ======================================

botonVolver.addEventListener("click", function(){

    window.location.href = "index.html";

});
