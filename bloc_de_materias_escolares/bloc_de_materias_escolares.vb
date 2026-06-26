Imports System
Imports System.Collections.Generic
Module bloc_de_materias_escolares
    Sub Main(args As String())
        Dim materias As New List(Of String)
        Dim total_materias As Integer = 0
        Dim opcion As Integer
        Dim posicion As Integer
        Dim materia As String
        Dim materia_buscar As String
        Dim nueva_materia As String
        Dim encontrada As Boolean
        '--------------------------------------------------'
        '--|menu_principal_de_bloc_de_materias_escolares|--'
        '--------------------------------------------------'
        While True
            Console.WriteLine()
            Console.WriteLine("=====================================")
            Console.WriteLine("     BLOC DE MATERIAS ESCOLARES")
            Console.WriteLine("=====================================")
            Console.WriteLine("1. Registrar materia")
            Console.WriteLine("2. Mostrar materias")
            Console.WriteLine("3. Buscar materia")
            Console.WriteLine("4. Modificar materia")
            Console.WriteLine("5. Eliminar materia")
            Console.WriteLine("6. Contar materias")
            Console.WriteLine("7. Salir")
            Console.WriteLine("=====================================")
            Console.Write("Seleccione una opcion: ")
            opcion = Convert.ToInt32(Console.ReadLine())
            Select Case opcion
                '-------------------------------'
                '--|registrar_nuevas_materias|--'
                '-------------------------------'
                Case 1
                    If total_materias < 100 Then
                        Console.WriteLine()
                        Console.Write("Ingrese el nombre de la materia: ")
                        materia = Console.ReadLine()
                        materias.Add(materia)
                        total_materias += 1
                        Console.WriteLine()
                        Console.WriteLine("Materia registrada correctamente.")
                    Else
                        Console.WriteLine()
                        Console.WriteLine("No hay espacio para mas materias.")
                    End If
                '--------------------------------'
                '--|mostrar_todas_las_materias|--'
                '--------------------------------'
                Case 2
                    Console.WriteLine()
                    Console.WriteLine("========== LISTA DE MATERIAS ==========")

                    If total_materias = 0 Then
                        Console.WriteLine("No hay materias registradas.")
                    Else
                        For i As Integer = 0 To total_materias - 1
                            Console.WriteLine((i + 1) & ". " & materias(i))
                        Next
                    End If
                '------------------------'
                '--|buscar_una_materia|--'
                '------------------------'
                Case 3
                    Console.WriteLine()
                    Console.Write("Ingrese la materia que desea buscar: ")
                    materia_buscar = Console.ReadLine()
                    encontrada = False
                    For i As Integer = 0 To total_materias - 1
                        If materias(i).ToLower() = materia_buscar.ToLower() Then
                            encontrada = True
                            Console.WriteLine()
                            Console.WriteLine(
                                "Materia encontrada en la posicion: " &
                                (i + 1)
                            )
                        End If
                    Next
                    If Not encontrada Then
                        Console.WriteLine()
                        Console.WriteLine("La materia no existe.")
                    End If
                '---------------------------'
                '--|modificar_una_materia|--'
                '---------------------------'
                Case 4
                    Console.WriteLine()
                    Console.Write(
                        "Ingrese el numero de la materia a modificar: "
                    )
                    posicion = Convert.ToInt32(Console.ReadLine())
                    If posicion >= 1 And posicion <= total_materias Then
                        Console.WriteLine()
                        Console.WriteLine(
                            "Materia actual: " &
                            materias(posicion - 1)
                        )
                        Console.Write("Ingrese el nuevo nombre: ")
                        nueva_materia = Console.ReadLine()
                        materias(posicion - 1) = nueva_materia
                        Console.WriteLine()
                        Console.WriteLine(
                            "Materia modificada correctamente."
                        )
                    Else
                        Console.WriteLine()
                        Console.WriteLine("Posicion invalida.")
                    End If
                '--------------------------'
                '--|eliminar_una_materia|--'
                '--------------------------'
                Case 5
                    Console.WriteLine()
                    Console.Write(
                        "Ingrese el numero de la materia a eliminar: "
                    )
                    posicion = Convert.ToInt32(Console.ReadLine())
                    If posicion >= 1 And posicion <= total_materias Then
                        '--------------------------------------'
                        '--|eliminar_la_materia_seleccionada|--'
                        '--------------------------------------'
                        materias.RemoveAt(posicion - 1)
                        total_materias -= 1
                        Console.WriteLine()
                        Console.WriteLine(
                            "Materia eliminada correctamente."
                        )
                    Else
                        Console.WriteLine()
                        Console.WriteLine("Posicion invalida.")

                    End If
                '---------------------'
                '--|contar_materias|--'
                '---------------------'
                Case 6
                    Console.WriteLine()
                    Console.WriteLine(
                        "Total de materias registradas: " &
                        total_materias
                    )
                '------------------------------'
                '--|salir_del_menu_principal|--'
                '------------------------------'
                Case 7
                    Console.WriteLine()
                    Console.WriteLine(
                        "Gracias por utilizar el Bloc de Materias Escolares."
                    )
                    Exit While
                Case Else
                    Console.WriteLine()
                    Console.WriteLine("Opcion no valida.")
            End Select
        End While
    End Sub
End Module