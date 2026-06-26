<?php
header("Content-Type: application/json");
include "conexion.php";
$accion = $_POST["accion"] ?? "";
if ($accion == "listar") {
    $sql = "SELECT * FROM materias_escolares ORDER BY id_materia DESC";
    $resultado = $conexion->query($sql);
    $materias = [];
    while ($fila = $resultado->fetch_assoc()) {
        $materias[] = $fila;
    }
    echo json_encode([
        "estado" => "ok",
        "datos" => $materias
    ]);
}
if ($accion == "crear") {
    $nombre = $_POST["nombre"];
    $descripcion = $_POST["descripcion"];
    $profesor = $_POST["profesor"];
    $horario = $_POST["horario"];
    $aula = $_POST["aula"];
    $estado = $_POST["estado"];
    $sql = "INSERT INTO materias_escolares 
    (nombre, descripcion, profesor, horario, aula, estado)
    VALUES 
    ('$nombre', '$descripcion', '$profesor', '$horario', '$aula', '$estado')";
    $conexion->query($sql);
    echo json_encode([
        "estado" => "ok",
        "mensaje" => "Materia creada correctamente"
    ]);
}
/*---------------------*/
/*--|editar_materias|--*/
/*---------------------*/
if ($accion == "editar") {
    $sql = "UPDATE materias_escolares 
            SET nombre = ?, 
                descripcion = ?, 
                profesor = ?, 
                horario = ?, 
                aula = ?, 
                estado = ?
            WHERE id_materia = ?";
    $stmt = $conexion->prepare($sql);
    $stmt->bind_param(
        "ssssssi",
        $_POST["nombre"],
        $_POST["descripcion"],
        $_POST["profesor"],
        $_POST["horario"],
        $_POST["aula"],
        $_POST["estado"],
        $_POST["id_materia"]
    );
    $stmt->execute();
}
/*-----------------------*/
/*--|eliminar_materias|--*/
/*-----------------------*/
if ($accion == "eliminar") {
    $id = $_POST["id_materia"];
    $sql = "DELETE FROM materias_escolares WHERE id_materia = $id";
    $conexion->query($sql);
    echo json_encode([
        "estado" => "ok",
        "mensaje" => "Materia eliminada correctamente"
    ]);
}
?>