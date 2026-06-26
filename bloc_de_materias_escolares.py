materias = []
total_materias = 0
#--------------------------------------------------#
#--|menu_principal_de_bloc_de_materias_escolares|--#
#--------------------------------------------------#
while True:
    print("")
    print("=====================================")
    print("     BLOC DE MATERIAS ESCOLARES")
    print("=====================================")
    print("1. Registrar materia")
    print("2. Mostrar materias")
    print("3. Buscar materia")
    print("4. Modificar materia")
    print("5. Eliminar materia")
    print("6. Contar materias")
    print("7. Salir")
    print("=====================================")
    opcion = int(input("Seleccione una opcion: "))
    #-------------------------------#
    #--|registrar_nuevas_materias|--#
    #-------------------------------#
    if opcion == 1:
        if total_materias < 100:
            print("")
            materia = input("Ingrese el nombre de la materia: ")
            materias.append(materia)
            total_materias += 1
            print("")
            print("Materia registrada correctamente.")
        else:
            print("")
            print("No hay espacio para mas materias.")
    #--------------------------------#
    #--|mostrar_todas_las_materias|--#
    #--------------------------------#
    elif opcion == 2:
        print("")
        print("========== LISTA DE MATERIAS ==========")
        if total_materias == 0:
            print("No hay materias registradas.")
        else:
            for i in range(total_materias):
                print(f"{i + 1}. {materias[i]}")
    #------------------------#
    #--|buscar_una_materia|--#
    #------------------------#
    elif opcion == 3:
        print("")
        materia_buscar = input("Ingrese la materia que desea buscar: ")
        encontrada = False
        for i in range(total_materias):
            if materias[i].lower() == materia_buscar.lower():
                encontrada = True
                print("")
                print(f"Materia encontrada en la posicion: {i + 1}")
        if not encontrada:
            print("")
            print("La materia no existe.")
    #---------------------------#
    #--|modificar_una_materia|--#
    #---------------------------#
    elif opcion == 4:
        print("")
        posicion = int(input("Ingrese el numero de la materia a modificar: "))
        if posicion >= 1 and posicion <= total_materias:
            print("")
            print(f"Materia actual: {materias[posicion - 1]}")
            nueva_materia = input("Ingrese el nuevo nombre: ")
            materias[posicion - 1] = nueva_materia
            print("")
            print("Materia modificada correctamente.")
        else:
            print("")
            print("Posicion invalida.")
    #--------------------------#
    #--|eliminar_una_materia|--#
    #--------------------------#
    elif opcion == 5:
        print("")
        posicion = int(input("Ingrese el numero de la materia a eliminar: "))
        if posicion >= 1 and posicion <= total_materias:
            #--------------------------------------#
            #--|eliminar_la_materia_seleccionada|--#
            #--------------------------------------#
            materias.pop(posicion - 1)
            total_materias -= 1
            print("")
            print("Materia eliminada correctamente.")
        else:
            print("")
            print("Posicion invalida.")
    #---------------------#
    #--|contar_materias|--#
    #---------------------#
    elif opcion == 6:
        print("")
        print(f"Total de materias registradas: {total_materias}")
    #------------------------------#
    #--|salir_del_menu_principal|--#
    #------------------------------#
    elif opcion == 7:
        print("")
        print("Gracias por utilizar el Bloc de Materias Escolares.")
        break
    else:
        print("")
        print("Opcion no valida.")