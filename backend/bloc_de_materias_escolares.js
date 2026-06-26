//----------------------------------------------//
//--|funcionalidad_bloc_de_materias_escolares|--//
//----------------------------------------------//
const LIMITE_TABLERO_DE_MATERIAS_ESCOLARES = 28;
function validarFormulario_bloc_de_materias_escolares()
{
    const nombre_materia_bloc_de_materias_escolares =
    document.getElementById(
        "nombre_materia_bloc_de_materias_escolares"
    ).value.trim();
    const descripcion_materia_bloc_de_materias_escolares =
    document.getElementById(
        "descripcion_materia_bloc_de_materias_escolares"
    ).value.trim();
    const profesor_materia_bloc_de_materias_escolares =
    document.getElementById(
        "profesor_materia_bloc_de_materias_escolares"
    ).value.trim();
    const horario_materia_bloc_de_materias_escolares =
    document.getElementById(
        "horario_materia_bloc_de_materias_escolares"
    ).value.trim();
    const aula_materia_bloc_de_materias_escolares =
    document.getElementById(
        "aula_materia_bloc_de_materias_escolares"
    ).value.trim();
    const estado_materia_bloc_de_materias_escolares =
    document.getElementById(
        "estado_materia_bloc_de_materias_escolares"
    ).value.trim();
    return (
        nombre_materia_bloc_de_materias_escolares !== "" &&
        descripcion_materia_bloc_de_materias_escolares !== "" &&
        profesor_materia_bloc_de_materias_escolares !== "" &&
        horario_materia_bloc_de_materias_escolares !== "" &&
        aula_materia_bloc_de_materias_escolares !== "" &&
        estado_materia_bloc_de_materias_escolares !== ""
    );
}
async function obtenerTotalMaterias()
{
    const formData = new FormData();
    formData.append("accion", "listar");
    const respuesta = await fetch(
        "bloc_de_materias_escolares.php",
        {
            method: "POST",
            body: formData
        }
    );
    const data = await respuesta.json();
    return data.datos.length;
}
async function mostrarMensajeFormulario_bloc_de_materias_escolares()
{
    const total_materias =
    await obtenerTotalMaterias();
    if (
        total_materias >= LIMITE_TABLERO_DE_MATERIAS_ESCOLARES
    )
    {
        alert(
            "Has llegado al límite de " +
            LIMITE_TABLERO_DE_MATERIAS_ESCOLARES +
            " materias."
        );
        return false;
    }
    if (
        validarFormulario_bloc_de_materias_escolares()
    )
    {
        alert(
            "Se ha creado la materia con éxito"
        );
        return true;
    }
    alert(
        "No se ha creado ninguna materia"
    );
    return false;
}
//----------------------------------------//
//--|funcionalidad_resumen_de_contenido|--//
//----------------------------------------//
function actualizarResumen_de_contenido()
{
    const total_materias_resumen_de_contenido =
    document.getElementById(
        "total_materias_resumen_de_contenido"
    );
    const materias_activas_resumen_de_contenido =
    document.getElementById(
        "materias_activas_resumen_de_contenido"
    );
    const materias_inactivas_resumen_de_contenido =
    document.getElementById(
        "materias_inactivas_resumen_de_contenido"
    );
    let total_materias =
    materias_tablero_de_materias_escolares.length;
    let total_materias_activas = 0;
    let total_materias_inactivas = 0;
    materias_tablero_de_materias_escolares.forEach(
        function(materia)
        {
            if(
                materia.estado === "Activos"
            )
            {
                total_materias_activas++;
            }
            if(
                materia.estado === "Inactivos"
            )
            {
                total_materias_inactivas++;
            }
        }
    );
    total_materias_resumen_de_contenido.textContent =
    total_materias;
    materias_activas_resumen_de_contenido.textContent =
    total_materias_activas;
    materias_inactivas_resumen_de_contenido.textContent =
    total_materias_inactivas;
}
//-------------------------------------------------//
//--|funcionalidad_tablero_de_materias_escolares|--//
//-------------------------------------------------//
const formulario_bloc_de_materias_escolares =
document.getElementById(
    "formulario_bloc_de_materias_escolares"
);
const cuerpo_tabla_tablero_de_materias_escolares =
document.getElementById(
    "cuerpo_tabla_tablero_de_materias_escolares"
);
let materias_tablero_de_materias_escolares = [];
async function cargarMaterias_tablero_de_materias_escolares()
{
    const formData = new FormData();
    formData.append(
        "accion",
        "listar"
    );
    const respuesta = await fetch(
        "bloc_de_materias_escolares.php",
        {
            method: "POST",
            body: formData
        }
    );
    const data = await respuesta.json();
    materias_tablero_de_materias_escolares =
    data.datos;
    mostrarMaterias_tablero_de_materias_escolares(
        materias_tablero_de_materias_escolares
    );
    actualizarResumen_de_contenido();
}
function mostrarMaterias_tablero_de_materias_escolares(materias)
{
    cuerpo_tabla_tablero_de_materias_escolares.innerHTML = "";
    if (materias.length === 0)
    {
        cuerpo_tabla_tablero_de_materias_escolares.innerHTML = `
            <tr>
                <td colspan="8" class="mensaje_vacio_tablero_de_materias_escolares">
                    <div class="contenido_tablero_de_materias_escolares_vacio">
                        <p>Ninguna materia añadida en el tablero</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    materias.forEach((materia) =>
    {
        const fila_tablero_de_materias_escolares =
        document.createElement("tr");
        fila_tablero_de_materias_escolares.innerHTML = `
            <td>${materia.id_materia}</td>
            <td>${materia.nombre}</td>
            <td>${materia.descripcion}</td>
            <td>${materia.profesor}</td>
            <td>${materia.horario}</td>
            <td>${materia.aula}</td>
            <td>${materia.estado}</td>
            <td>
                <div class="acciones_tablero_de_materias_escolares">
                    <i class="fa-solid fa-eye boton_ver_tablero_de_materias_escolares"
                        data-id="${materia.id_materia}"
                        title="Vista previa"></i>
                    <i class="fa-solid fa-pen-to-square boton_editar_tablero_de_materias_escolares"
                        data-id="${materia.id_materia}"
                        title="Editar"></i>
                    <i class="fa-solid fa-trash boton_eliminar_tablero_de_materias_escolares"
                        data-id="${materia.id_materia}"
                        title="Eliminar"></i>
                </div>
            </td>
        `;
        cuerpo_tabla_tablero_de_materias_escolares.appendChild(
            fila_tablero_de_materias_escolares
        );
    });
}
formulario_bloc_de_materias_escolares.addEventListener(
    "submit",
    async function(evento)
    {
        evento.preventDefault();
        if (!mostrarMensajeFormulario_bloc_de_materias_escolares())
        {
            return;
        }
        const formData = new FormData();
        formData.append("accion", "crear");
        formData.append(
            "nombre",
            document.getElementById("nombre_materia_bloc_de_materias_escolares").value
        );
        formData.append(
            "descripcion",
            document.getElementById("descripcion_materia_bloc_de_materias_escolares").value
        );
        formData.append(
            "profesor",
            document.getElementById("profesor_materia_bloc_de_materias_escolares").value
        );
        formData.append(
            "horario",
            document.getElementById("horario_materia_bloc_de_materias_escolares").value
        );
        formData.append(
            "aula",
            document.getElementById("aula_materia_bloc_de_materias_escolares").value
        );
        formData.append(
            "estado",
            document.getElementById("estado_materia_bloc_de_materias_escolares").value
        );
        await fetch(
            "bloc_de_materias_escolares.php",
            {
                method: "POST",
                body: formData
            }
        );
        alert("Materia creada correctamente");
        formulario_bloc_de_materias_escolares.reset();
        cargarMaterias_tablero_de_materias_escolares();
    }
);
cuerpo_tabla_tablero_de_materias_escolares.addEventListener(
    "click",
    async function(evento)
    {
        const id = evento.target.dataset.id;
        /*------------------*/
        /*--|vista_previa|--*/
        /*------------------*/
        if (
            evento.target.classList.contains(
                "boton_ver_tablero_de_materias_escolares"
            )
        )
        {
            const formData = new FormData();
            formData.append("accion", "listar");
            const res = await fetch(
                "bloc_de_materias_escolares.php",
                {
                    method: "POST",
                    body: formData
                }
            );
            const data = await res.json();
            const materia = data.datos.find(m => m.id_materia == id);
            alert(
                "Materia: " + materia.nombre +
                "\n\nDescripción: " + materia.descripcion +
                "\n\nProfesor: " + materia.profesor +
                "\n\nHorario: " + materia.horario +
                "\n\nAula: " + materia.aula +
                "\n\nEstado: " + materia.estado
            );
        }
        /*------------*/
        /*--|editar|--*/
        /*------------*/
        if (
            evento.target.classList.contains(
                "boton_editar_tablero_de_materias_escolares"
            )
        )
        {
            const idMateria = id;
            const formDataBuscar = new FormData();
            formDataBuscar.append("accion", "listar");
            const respuesta = await fetch(
                "bloc_de_materias_escolares.php",
                {
                    method: "POST",
                    body: formDataBuscar
                }
            );
            const data = await respuesta.json();
            const materia = data.datos.find(
                m => m.id_materia == idMateria
            );
            if (!materia)
            {
                alert("No se encontró la materia");
                return;
            }
            const nombre = prompt("Editar nombre:", materia.nombre);
            const descripcion = prompt("Editar descripción:", materia.descripcion);
            const profesor = prompt("Editar profesor:", materia.profesor);
            const horario = prompt("Editar horario:", materia.horario);
            const aula = prompt("Editar aula:", materia.aula);
            const estado = prompt("Editar estado:", materia.estado);
            if (estado === null || estado.trim() === "")
            {
                alert("Estado no puede quedar vacío");
                return;
            }
            const formData = new FormData();
            formData.append("accion", "editar");
            formData.append("id_materia", idMateria);
            formData.append("nombre", nombre);
            formData.append("descripcion", descripcion);
            formData.append("profesor", profesor);
            formData.append("horario", horario);
            formData.append("aula", aula);
            formData.append("estado", estado);
            await fetch(
                "bloc_de_materias_escolares.php",
                {
                    method: "POST",
                    body: formData
                }
            );
            alert("Materia actualizada correctamente");
            cargarMaterias_tablero_de_materias_escolares();
        }
        /*--------------*/
        /*--|eliminar|--*/
        /*--------------*/
        if (
            evento.target.classList.contains(
                "boton_eliminar_tablero_de_materias_escolares"
            )
        )
        {
            const confirmar = confirm("¿Desea eliminar esta materia?");
            if (!confirmar) return;
            const formData = new FormData();
            formData.append("accion", "eliminar");
            formData.append("id_materia", id);
            await fetch(
                "bloc_de_materias_escolares.php",
                {
                    method: "POST",
                    body: formData
                }
            );
            alert("Materia eliminada correctamente");
            cargarMaterias_tablero_de_materias_escolares();
        }
    }
);
cargarMaterias_tablero_de_materias_escolares();