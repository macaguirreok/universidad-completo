
const URL_NOTAS = "http://localhost:3000/notas";
const URL_ALUMNOS = "http://localhost:3000/alumnos";
const URL_MATERIAS = "http://localhost:3000/materias";
const URL_INSCRIPCIONES = "http://localhost:3000/inscripciones";

// Elementos principales
const divPrincipal = crearDivs("divPrincipal");
document.body.appendChild(divPrincipal);

const textoPrincipal = crearTextoh1("Notas");
divPrincipal.appendChild(textoPrincipal);

const botonCrearNota = crearBoton("btnCrearNota");
botonCrearNota.textContent = "Crear nota";
divPrincipal.appendChild(botonCrearNota);

// Tabla
const seccionNotas = crearDivs("seccionNotas");
divPrincipal.appendChild(seccionNotas);

const tablaNotas = document.createElement("table");
seccionNotas.appendChild(tablaNotas);

const cabeceraTabla = document.createElement("thead");
tablaNotas.appendChild(cabeceraTabla);

const filaCabecera = document.createElement("tr");
cabeceraTabla.appendChild(filaCabecera);

const encabezados = ["Alumno", "Materia", "Nota", "Fecha", "Acciones"];

encabezados.forEach((texto, indice) => {
    const th = crearColumnaCabecera(`HC${indice}`);
    th.textContent = texto;
    filaCabecera.appendChild(th);
});

const tbody = document.createElement("tbody");
tablaNotas.appendChild(tbody);

// Variables para almacenar los datos
let notas = [];
let alumnos = [];
let materias = [];
let inscripciones = [];


// FUNCIONES AUXILIARES

function crearDivs(idNombre) {
    const div = document.createElement("div");
    div.id = idNombre;
    return div;
}

function crearTextoh1(texto) {
    const h1 = document.createElement("h1");
    h1.textContent = texto;
    return h1;
}

function crearTextoh2(texto) {
    const h2 = document.createElement("h2");
    h2.textContent = texto;
    return h2;
}

function crearBoton(idNombre) {
    const boton = document.createElement("button");
    boton.id = idNombre;
    boton.type = "button";
    return boton;
}

function crearForm(idNombre) {
    const formulario = document.createElement("form");
    formulario.id = idNombre;
    return formulario;
}

function crearInput(idNombre, tipo) {
    const input = document.createElement("input");
    input.id = idNombre;
    input.type = tipo;
    return input;
}

function crearColumnaCabecera(idNombre) {
    const th = document.createElement("th");
    th.id = idNombre;
    return th;
}

function crearColumnaTbody(idNombre) {
    const td = document.createElement("td");
    td.id = idNombre;
    return td;
}


// OBTENER DATOS DE LA API

async function obtenerNotas() {
    const respuesta = await fetch(URL_NOTAS);

    if (!respuesta.ok) {
        throw new Error("No se pudieron obtener las notas");
    }

    return await respuesta.json();
}

async function obtenerAlumnos() {
    const respuesta = await fetch(URL_ALUMNOS);

    if (!respuesta.ok) {
        throw new Error("No se pudieron obtener los alumnos");
    }

    return await respuesta.json();
}

async function obtenerMaterias() {
    const respuesta = await fetch(URL_MATERIAS);

    if (!respuesta.ok) {
        throw new Error("No se pudieron obtener las materias");
    }

    return await respuesta.json();
}

async function obtenerInscripciones() {
    const respuesta = await fetch(URL_INSCRIPCIONES);

    if (!respuesta.ok) {
        throw new Error("No se pudieron obtener las inscripciones");
    }

    return await respuesta.json();
}


// MOSTRAR NOTAS EN LA TABLA

async function mostrarNotas() {
    try {
        notas = await obtenerNotas();

        notas.sort((a, b) => a.id_nota - b.id_nota);

        tbody.innerHTML = "";

        notas.forEach(nota => {
            const fila = document.createElement("tr");

            const alumno = crearColumnaTbody("alumno");
            alumno.textContent = nota.alumno;
            fila.appendChild(alumno);

            const materia = crearColumnaTbody("materia");
            materia.textContent = nota.materia;
            fila.appendChild(materia);

            const calificacion = crearColumnaTbody("nota");
            calificacion.textContent = nota.nota;
            fila.appendChild(calificacion);

            const fecha = crearColumnaTbody("fecha");
            fecha.textContent = new Date(nota.fecha).toLocaleDateString("es-AR");
            fila.appendChild(fecha);

            const acciones = crearColumnaTbody("acciones");

            const botonEditar = crearBoton("btnEditar");
            botonEditar.textContent = "Editar";
            botonEditar.addEventListener("click", () => {
                crearFormularioEdicion(nota);
            });
            acciones.appendChild(botonEditar);

            const botonEliminar = crearBoton("btnEliminar");
            botonEliminar.textContent = "Eliminar";
            botonEliminar.addEventListener("click", () => {
                eliminarNota(nota.id_nota);
            });
            acciones.appendChild(botonEliminar);

            fila.appendChild(acciones);
            tbody.appendChild(fila);
        });

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}


// FORMULARIO PARA CREAR UNA NOTA

async function crearFormulario() {
    try {
        alumnos = await obtenerAlumnos();
        materias = await obtenerMaterias();
        inscripciones = await obtenerInscripciones();

        const formularioExistente = document.getElementById("formu");
        if (formularioExistente) formularioExistente.remove();

        const formulario = crearForm("formu");

        const titulo = crearTextoh2("Registrar nota");
        formulario.appendChild(titulo);

        // SELECT ALUMNO
        const labelAlumno = document.createElement("label");
        labelAlumno.htmlFor = "selectAlumno";
        formulario.appendChild(labelAlumno);

        const selectAlumno = document.createElement("select");
        selectAlumno.id = "selectAlumnos";
        selectAlumno.required = true;
        formulario.appendChild(selectAlumno);

        const opcionAlumno = document.createElement("option");
        opcionAlumno.value = "";
        opcionAlumno.textContent = "Seleccionar alumno";
        selectAlumno.appendChild(opcionAlumno);

        alumnos.forEach(alumno => {
            const opcion = document.createElement("option");
            opcion.value = alumno.id_alumno;
            opcion.textContent = alumno.nombre;
            selectAlumno.appendChild(opcion);
        });

        // SELECT MATERIA
        const labelMateria = document.createElement("label");
        labelMateria.htmlFor = "selectMateria";
        formulario.appendChild(labelMateria);

        const selectMateria = document.createElement("select");
        selectMateria.id = "selectMaterias";
        selectMateria.required = true;
        formulario.appendChild(selectMateria);

        const opcionMateria = document.createElement("option");
        opcionMateria.value = "";
        opcionMateria.textContent = "Seleccionar materia";
        selectMateria.appendChild(opcionMateria);

        materias.forEach(materia => {
            const opcion = document.createElement("option");
            opcion.value = materia.id_materia;
            opcion.textContent = materia.nombre;
            selectMateria.appendChild(opcion);
        });

        // SELECT DE INSCRIPCIÓN (SOLO SI HAY MÁS DE UNA)
        const labelInscripcion = document.createElement("label");
        labelInscripcion.htmlFor = "selectInscripcion";
        labelInscripcion.hidden = true;
        formulario.appendChild(labelInscripcion);

        const selectInscripcion = document.createElement("select");
        selectInscripcion.id = "selectInscripcion";
        selectInscripcion.hidden = true;
        formulario.appendChild(selectInscripcion);

        let inscripcionSeleccionada = null;

        function actualizarInscripciones() {
            selectInscripcion.innerHTML = "";
            labelInscripcion.hidden = true;
            selectInscripcion.hidden = true;
            inscripcionSeleccionada = null;

            if (!selectAlumno.value || !selectMateria.value) return;

            const alumnoSeleccionado = alumnos.find(
                alumno => alumno.id_alumno === Number(selectAlumno.value)
            );

            const materiaSeleccionada = materias.find(
                materia => materia.id_materia === Number(selectMateria.value)
            );

            if (!alumnoSeleccionado || !materiaSeleccionada) return;

            const coincidencias = inscripciones.filter(inscripcion =>
                inscripcion.alumno === alumnoSeleccionado.nombre &&
                inscripcion.materia === materiaSeleccionada.nombre
            );

            if (coincidencias.length === 0) {
                alert("El alumno no tiene una inscripción en esa materia.");
                return;
            }

            if (coincidencias.length === 1) {
                inscripcionSeleccionada = coincidencias[0];
                return;
            }

            labelInscripcion.hidden = false;
            selectInscripcion.hidden = false;
            selectInscripcion.required = true;

            const opcionInicial = document.createElement("option");
            opcionInicial.value = "";
            opcionInicial.textContent = "Seleccionar inscripción";
            selectInscripcion.appendChild(opcionInicial);

            coincidencias.forEach(inscripcion => {
                const opcion = document.createElement("option");
                opcion.value = inscripcion.id_inscripcion;
                opcion.textContent =
                    `Año ${inscripcion.anio_cursada} - Inscripción ${inscripcion.id_inscripcion}`;
                selectInscripcion.appendChild(opcion);
            });

            selectInscripcion.addEventListener("change", () => {
                inscripcionSeleccionada = coincidencias.find(
                    inscripcion =>
                        inscripcion.id_inscripcion === Number(selectInscripcion.value)
                );
            });
        }

        selectAlumno.addEventListener("change", actualizarInscripciones);
        selectMateria.addEventListener("change", actualizarInscripciones);

        // INPUT NOTA
        const labelNota = document.createElement("label");
        labelNota.htmlFor = "inputNota";
        formulario.appendChild(labelNota);

        const inputNota = crearInput("inputNota", "number");
        inputNota.min = 1;
        inputNota.max = 10;
        inputNota.step = "0.01";
        inputNota.required = true;
        formulario.appendChild(inputNota);

        // INPUT FECHA
        const labelFecha = document.createElement("label");
        labelFecha.htmlFor = "inputFecha";
        formulario.appendChild(labelFecha);

        const inputFecha = crearInput("inputFecha", "date");
        inputFecha.required = true;
        formulario.appendChild(inputFecha);

        // BOTÓN GUARDAR
        const botonGuardar = crearBoton("btnGuardar");
        botonGuardar.textContent = "Guardar";
        botonGuardar.type = "submit";
        formulario.appendChild(botonGuardar);

        // BOTÓN CANCELAR
        const botonCancelar = crearBoton("btnCancelar");
        botonCancelar.textContent = "Cancelar";
        botonCancelar.addEventListener("click", () => formulario.remove());
        formulario.appendChild(botonCancelar);

        formulario.addEventListener("submit", async (e) => {
            e.preventDefault();

            if (!selectAlumno.value || !selectMateria.value) {
                alert("Seleccioná un alumno y una materia.");
                return;
            }

            const alumnoSeleccionado = alumnos.find(
                alumno => alumno.id_alumno === Number(selectAlumno.value)
            );

            const materiaSeleccionada = materias.find(
                materia => materia.id_materia === Number(selectMateria.value)
            );

            const coincidencias = inscripciones.filter(inscripcion =>
                inscripcion.alumno === alumnoSeleccionado.nombre &&
                inscripcion.materia === materiaSeleccionada.nombre
            );

            if (coincidencias.length === 0) {
                alert("No existe una inscripción para ese alumno y esa materia.");
                return;
            }

            if (coincidencias.length > 1 && !inscripcionSeleccionada) {
                alert("Seleccioná la inscripción correspondiente.");
                return;
            }

            if (coincidencias.length === 1) {
                inscripcionSeleccionada = coincidencias[0];
            }

            const datosNota = {
                id_alumno: Number(selectAlumno.value),
                id_materia: Number(selectMateria.value),
                anio_cursada: inscripcionSeleccionada.anio_cursada,
                nota: Number(inputNota.value),
                fecha: inputFecha.value
            };

            try {
                const respuesta = await fetch(URL_NOTAS, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(datosNota)
                });

                const resultado = await respuesta.json();

                if (!respuesta.ok) {
                    throw new Error(resultado.mensaje);
                }

                alert(resultado.mensaje);
                formulario.remove();
                await mostrarNotas();

            } catch (error) {
                console.error(error);
                alert(error.message);
            }
        });

        divPrincipal.appendChild(formulario);
        formulario.scrollIntoView({
            behavior: "smooth",
            block: "end"
        });

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}


// FORMULARIO PARA EDITAR UNA NOTA

function crearFormularioEdicion(nota) {
    const formularioExistente = document.getElementById("formu");
    if (formularioExistente) formularioExistente.remove();

    const formulario = crearForm("formu");

    const titulo = crearTextoh2("Editar nota");
    formulario.appendChild(titulo);

    // ALUMNO (SOLO LECTURA)
    const labelAlumno = document.createElement("label");
    formulario.appendChild(labelAlumno);

    const alumno = crearInput("alumnoNota", "text");
    alumno.value = nota.alumno;
    alumno.readOnly = true;
    formulario.appendChild(alumno);

    // MATERIA (SOLO LECTURA)
    const labelMateria = document.createElement("label");
    formulario.appendChild(labelMateria);

    const materia = crearInput("materiaNota", "text");
    materia.value = nota.materia;
    materia.readOnly = true;
    formulario.appendChild(materia);

    // NOTA
    const labelNota = document.createElement("label");
    formulario.appendChild(labelNota);

    const inputNota = crearInput("inputNota", "number");
    inputNota.min = 1;
    inputNota.max = 10;
    inputNota.step = "0.01";
    inputNota.value = nota.nota;
    inputNota.required = true;
    formulario.appendChild(inputNota);

    // FECHA
    const labelFecha = document.createElement("label");
    formulario.appendChild(labelFecha);

    const inputFecha = crearInput("inputFecha", "date");
    inputFecha.value = nota.fecha.split("T")[0];
    inputFecha.required = true;
    formulario.appendChild(inputFecha);

    // BOTÓN ACTUALIZAR
    const botonActualizar = crearBoton("btnActualizar");
    botonActualizar.textContent = "Actualizar";
    botonActualizar.type = "submit";
    formulario.appendChild(botonActualizar);

    // BOTÓN CANCELAR
    const botonCancelar = crearBoton("btnCancelar");
    botonCancelar.textContent = "Cancelar";
    botonCancelar.addEventListener("click", () => formulario.remove());
    formulario.appendChild(botonCancelar);

    formulario.addEventListener("submit", async (e) => {
        e.preventDefault();

        const datosNota = {
            id_alumno: nota.id_alumno,
            id_materia: nota.id_materia,
            anio_cursada: nota.anio_cursada,
            nota: Number(inputNota.value),
            fecha: inputFecha.value
        };

        try {
            const respuesta = await fetch(`${URL_NOTAS}/${nota.id_nota}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datosNota)
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(resultado.mensaje);
            }

            alert(resultado.mensaje);
            formulario.remove();
            await mostrarNotas();

        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    });

    divPrincipal.appendChild(formulario);
    formulario.scrollIntoView({
        behavior: "smooth",
        block: "end"
    });
}


// ELIMINAR NOTA

async function eliminarNota(idNota) {
    const confirmar = confirm("¿Estás segura de que querés eliminar esta nota?");

    if (!confirmar) return;

    try {
        const respuesta = await fetch(`${URL_NOTAS}/${idNota}`, {
            method: "DELETE"
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.mensaje);
        }

        alert(resultado.mensaje);
        await mostrarNotas();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}


// EVENTOS INICIALES

botonCrearNota.addEventListener("click", crearFormulario);

mostrarNotas();
