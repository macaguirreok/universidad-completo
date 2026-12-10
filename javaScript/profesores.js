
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

// Creamos el botón de crear profesor

const botonCrearProfesor = crearBoton("botonCrear");
botonCrearProfesor.textContent = "Crear Profesor";
botonCrearProfesor.type = "button";
divPrincipal.appendChild(botonCrearProfesor);

// Creamos subtítulo h2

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

// Función para crear columnas (th)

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

// Creamos el tbody

const tbody = document.createElement("tbody");
tabla.appendChild(tbody);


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

    tbody.innerHTML = ""; // Elimina las filas anteriores

    for (let profesor of profesores){

        const idProfesor = profesor.id_profesor;

        const nombreProfesor = profesor.nombre;

        const tr = document.createElement("tr");

        tbody.appendChild(tr);

        // Función para crear columnas (td)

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

        // Creamos los botones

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

                const resultado = await respuesta.json();

                if (!respuesta.ok) {
                    throw new Error(resultado.mensaje);
                }

                alert(resultado.mensaje);

                mostrarProfesores();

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

    // Verificamos si ya existe el formulario

    const formularioExistente = document.getElementById("formu");

    if (formularioExistente) {
        return;
    }

    // Creamos el formulario

    const formulario = crearForm("formu");

    divPrincipal.appendChild(formulario);

    // Agregamos el título

    const titulo = crearTextoh2("CrearProfesor");

    titulo.textContent = "Crear profesor";

    formulario.appendChild(titulo);

    // Agregamos el input

    const input = crearInput("inputNombre");

    input.placeholder = "Nombre del profesor";

    formulario.appendChild(input);

    // Agregamos el botón guardar

    const botonAgregar = crearBoton("guardar");

    botonAgregar.textContent = "Guardar profesor";

    botonAgregar.type = "button";

    formulario.appendChild(botonAgregar);


    // Evento para el botón agregar

    botonAgregar.addEventListener("click", async function() {

        const nombre = input.value;

        // Creamos el objeto con los datos del profesor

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

    // Bajamos hasta el formulario

    formulario.scrollIntoView({ behavior: "smooth", block: "end" });

}


// Evento del botón crear

botonCrearProfesor.addEventListener("click", crearFormulario);


// ======================================
//        PUT: EDITAR PROFESOR
// ======================================

async function mostrarFormularioEditar(profesor) {

    // Evitamos que haya dos formularios abiertos

    const formularioExistente = document.getElementById("formu");

    if (formularioExistente) {
        return;
    }

    // Creamos el formulario

    const formulario = crearForm("formu");

    divPrincipal.appendChild(formulario);

    // Título

    const titulo = crearTextoh2("editarProfesor");

    titulo.textContent = "Editar profesor";

    formulario.appendChild(titulo);

    // Input con el nombre actual

    const input = crearInput("inputNombre");

    input.value = profesor.nombre;

    formulario.appendChild(input);

    // Botón guardar cambios

    const botonGuardar = crearBoton("guardarCambios");

    botonGuardar.textContent = "Guardar cambios";

    botonGuardar.type = "button";

    formulario.appendChild(botonGuardar);


    // Evento para modificar el profesor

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

    formulario.scrollIntoView({ behavior: "smooth", block: "end" });

}


// ======================================
//        BOTON VOLVER AL HOME
// ======================================

botonVolver.addEventListener("click", function(){

    window.location.href = "index.html";

});
