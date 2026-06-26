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
function mostrarMensajeFormulario_bloc_de_materias_escolares()
{
    if(
        materias_tablero_de_materias_escolares.length >=
        LIMITE_TABLERO_DE_MATERIAS_ESCOLARES
    )
    {
        alert(
            "Has llegado al límite de " +
            LIMITE_TABLERO_DE_MATERIAS_ESCOLARES +
            " materias."
        );
        return false;
    }
    if(
        validarFormulario_bloc_de_materias_escolares()
    )
    {
        alert(
            "sea creado la materia con exito"
        );
        return true;
    }
    alert(
        "no se a creado ninguna materia"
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
let contador_tablero_de_materias_escolares = 0;
let materias_tablero_de_materias_escolares =
JSON.parse(
    localStorage.getItem(
        "materias_tablero_de_materias_escolares"
    )
) || [];
function guardarMaterias_tablero_de_materias_escolares()
{
    localStorage.setItem(
        "materias_tablero_de_materias_escolares",
        JSON.stringify(
            materias_tablero_de_materias_escolares
        )
    );
}
function mostrarMaterias_tablero_de_materias_escolares()
{
    cuerpo_tabla_tablero_de_materias_escolares
    .innerHTML = "";
    if(
        materias_tablero_de_materias_escolares.length === 0
    )
    {
        cuerpo_tabla_tablero_de_materias_escolares
        .innerHTML = `
            <tr>
                <td
                    colspan="8"
                    class="
                    mensaje_vacio_tablero_de_materias_escolares
                    "
                >
                    <div
                        class="
                        contenido_tablero_de_materias_escolares_vacio
                        "
                    >
                        <p>
                            Ninguna materia añadida en el tablero
                        </p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    materias_tablero_de_materias_escolares.forEach(
        function(
            materia,
            indice
        )
        {
            const fila_tablero_de_materias_escolares =
            document.createElement("tr");
            fila_tablero_de_materias_escolares
            .innerHTML = `
                <td>
                    ${indice + 1}
                </td>
                <td>
                    ${materia.nombre}
                </td>
                <td>
                    ${materia.descripcion}
                </td>
                <td>
                    ${materia.profesor}
                </td>
                <td>
                    ${materia.horario}
                </td>
                <td>
                    ${materia.aula}
                </td>
                <td>
                    ${materia.estado}
                </td>
                <td>
                    <div
                        class="
                        acciones_tablero_de_materias_escolares
                        "
                    >
                        <i
                            class="
                            fa-solid
                            fa-eye
                            boton_ver_tablero_de_materias_escolares
                            "
                            data-indice="${indice}"
                            title="Vista previa"
                        ></i>
                        
                        <i
                            class="
                            fa-solid
                            fa-pen-to-square
                            boton_editar_tablero_de_materias_escolares
                            "
                            data-indice="${indice}"
                            title="Editar"
                        ></i>
                        
                        <i
                            class="
                            fa-solid
                            fa-trash
                            boton_eliminar_tablero_de_materias_escolares
                            "
                            data-indice="${indice}"
                            title="Eliminar"
                        ></i>
                    </div>
                </td>
            `;
            cuerpo_tabla_tablero_de_materias_escolares
            .appendChild(
                fila_tablero_de_materias_escolares
            );
        }
    );
    contador_tablero_de_materias_escolares =
    materias_tablero_de_materias_escolares.length;
}
formulario_bloc_de_materias_escolares
.addEventListener(
    "submit",
    function(evento)
    {
        evento.preventDefault();
        if(
            !mostrarMensajeFormulario_bloc_de_materias_escolares()
        )
        {
            return;
        }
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
        ).value;
        const aula_materia_bloc_de_materias_escolares =
        document.getElementById(
            "aula_materia_bloc_de_materias_escolares"
        ).value.trim();
        const estado_materia_bloc_de_materias_escolares =
        document.getElementById(
            "estado_materia_bloc_de_materias_escolares"
        ).value;
        materias_tablero_de_materias_escolares.push(
            {
                nombre:
                nombre_materia_bloc_de_materias_escolares,
                descripcion:
                descripcion_materia_bloc_de_materias_escolares,
                profesor:
                profesor_materia_bloc_de_materias_escolares,
                horario:
                horario_materia_bloc_de_materias_escolares,
                aula:
                aula_materia_bloc_de_materias_escolares,
                estado:
                estado_materia_bloc_de_materias_escolares
            }
        );
        guardarMaterias_tablero_de_materias_escolares();
        mostrarMaterias_tablero_de_materias_escolares();
        actualizarResumen_de_contenido();
        formulario_bloc_de_materias_escolares
        .reset();
    }
);
mostrarMaterias_tablero_de_materias_escolares();
actualizarResumen_de_contenido();
cuerpo_tabla_tablero_de_materias_escolares
.addEventListener(
    "click",
    function(evento)
    {
        //------------------//
        //--|vista_previa|--//
        //------------------//
        if(
            evento.target.classList.contains(
                "boton_ver_tablero_de_materias_escolares"
            )
        )
        {
            const indice =
            evento.target.dataset.indice;
            const materia =
            materias_tablero_de_materias_escolares[
                indice
            ];
            alert(
                "Materia: " +
                materia.nombre +
                "\n\nDescripción: " +
                materia.descripcion +
                "\n\nProfesor: " +
                materia.profesor +
                "\n\nHorario: " +
                materia.horario +
                "\n\nAula: " +
                materia.aula +
                "\n\nEstado: " +
                materia.estado
            );
        }
        //------------//
        //--|editar|--//
        //------------//
        if(
            evento.target.classList.contains(
                "boton_editar_tablero_de_materias_escolares"
            )
        )
        {
            const indice =
            evento.target.dataset.indice;
            const materia =
            materias_tablero_de_materias_escolares[
                indice
            ];
            const nuevo_nombre =
            prompt(
                "Editar nombre:",
                materia.nombre
            );
            if(
                nuevo_nombre === null
            )
            {
                return;
            }
            const nueva_descripcion =
            prompt(
                "Editar descripción:",
                materia.descripcion
            );
            if(
                nueva_descripcion === null
            )
            {
                return;
            }
            const nuevo_profesor =
            prompt(
                "Editar profesor:",
                materia.profesor
            );
            if(
                nuevo_profesor === null
            )
            {
                return;
            }
            const nuevo_horario =
            prompt(
                "Editar horario:",
                materia.horario
            );
            if(
                nuevo_horario === null
            )
            {
                return;
            }
            const nueva_aula =
            prompt(
                "Editar aula:",
                materia.aula
            );
            if(
                nueva_aula === null
            )
            {
                return;
            }
            const nuevo_estado =
            prompt(
                "Editar estado:",
                materia.estado
            );
            if(
                nuevo_estado === null
            )
            {
                return;
            }
            materias_tablero_de_materias_escolares[
                indice
            ] =
            {
                nombre: nuevo_nombre,
                descripcion: nueva_descripcion,
                profesor: nuevo_profesor,
                horario: nuevo_horario,
                aula: nueva_aula,
                estado: nuevo_estado
            };
            guardarMaterias_tablero_de_materias_escolares();
            mostrarMaterias_tablero_de_materias_escolares();
            actualizarResumen_de_contenido();
            alert(
                "Materia actualizada correctamente"
            );
        }
        //--------------//
        //--|eliminar|--//
        //--------------//
        if(
            evento.target.classList.contains(
                "boton_eliminar_tablero_de_materias_escolares"
            )
        )
        {
            const indice =
            evento.target.dataset.indice;
            const confirmar =
            confirm(
                "¿Desea eliminar esta materia?"
            );
            if(
                !confirmar
            )
            {
                return;
            }
            materias_tablero_de_materias_escolares
            .splice(
                indice,
                1
            );
            guardarMaterias_tablero_de_materias_escolares();
            mostrarMaterias_tablero_de_materias_escolares();
            actualizarResumen_de_contenido();
            alert(
                "Materia eliminada correctamente"
            );
        }
    }
);