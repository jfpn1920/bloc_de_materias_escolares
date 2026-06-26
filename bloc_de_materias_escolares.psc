Algoritmo bloc_de_materias_escolares
	Dimension materias[100]
	Definir materias Como Caracter
	Definir opcion Como Entero
	Definir total_materias Como Entero
	Definir i Como Entero
	Definir posicion Como Entero
	Definir materia_buscar Como Caracter
	Definir nueva_materia Como Caracter
	Definir encontrada Como Logico
	total_materias <- 0
	//-------------------------------------------------//
	//--|menu_pricipal_de_bloc_de_materias_escolares|--//
	//-------------------------------------------------//
	Repetir
		Escribir ""
		Escribir "====================================="
		Escribir "     BLOC DE MATERIAS ESCOLARES"
		Escribir "====================================="
		Escribir "1. Registrar materia"
		Escribir "2. Mostrar materias"
		Escribir "3. Buscar materia"
		Escribir "4. Modificar materia"
		Escribir "5. Eliminar materia"
		Escribir "6. Contar materias"
		Escribir "7. Salir"
		Escribir "====================================="
		Escribir "Seleccione una opcion:"
		Leer opcion
		Segun opcion Hacer
			//-----------------------------//
			//--|registrar_nuevas_tareas|--//
			//-----------------------------//
			1:
				Si total_materias < 100 Entonces
					Escribir ""
					Escribir "Ingrese el nombre de la materia:"
					Leer materias[total_materias + 1]
					total_materias <- total_materias + 1
					Escribir ""
					Escribir "Materia registrada correctamente."
				SiNo
					Escribir ""
					Escribir "No hay espacio para mas materias."
				FinSi
			//--------------------------------//
			//--|mostrar_todos_las_materias|--//
			//--------------------------------//
			2:
				Escribir ""
				Escribir "========== LISTA DE MATERIAS =========="
				Si total_materias = 0 Entonces
					Escribir "No hay materias registradas."
				SiNo
					Para i <- 1 Hasta total_materias Con Paso 1 Hacer
						Escribir i , ". " , materias[i]
					FinPara
				FinSi
			//------------------------//
			//--|buscar_una_materia|--//
			//------------------------//
			3:
				Escribir ""
				Escribir "Ingrese la materia que desea buscar:"
				Leer materia_buscar
				encontrada <- Falso
				Para i <- 1 Hasta total_materias Con Paso 1 Hacer
					Si materias[i] = materia_buscar Entonces
						encontrada <- Verdadero
						Escribir ""
						Escribir "Materia encontrada en la posicion: ", i
					FinSi
				FinPara
				Si encontrada = Falso Entonces
					Escribir ""
					Escribir "La materia no existe."
				FinSi
			//---------------------------//
			//--|modificar_una_materia|--//
			//---------------------------//
			4:
				Escribir ""
				Escribir "Ingrese el numero de la materia a modificar:"
				Leer posicion
				Si posicion >= 1 Y posicion <= total_materias Entonces
					Escribir ""
					Escribir "Materia actual: ", materias[posicion]
					Escribir "Ingrese el nuevo nombre:"
					Leer nueva_materia
					materias[posicion] <- nueva_materia
					Escribir ""
					Escribir "Materia modificada correctamente."
				SiNo
					Escribir ""
					Escribir "Posicion invalida."
				FinSi
			//--------------------------//
			//--|eliminar_una_materia|--//
			//--------------------------//
			5:
				Escribir ""
				Escribir "Ingrese el numero de la materia a eliminar:"
				Leer posicion
				Si posicion >= 1 Y posicion <= total_materias Entonces
					Para i <- posicion Hasta total_materias - 1 Con Paso 1 Hacer
						materias[i] <- materias[i + 1]
					FinPara
					total_materias <- total_materias - 1
					Escribir ""
					Escribir "Materia eliminada correctamente."
				SiNo
					Escribir ""
					Escribir "Posicion invalida."
				FinSi
			//---------------------//
			//--|contar_materias|--//
			//---------------------//
			6:
				Escribir ""
				Escribir "Total de materias registradas: ", total_materias
			//-----------------------------//
			//--|salir_del_menu_pricipal|--//
			//-----------------------------//
			7:
				Escribir ""
				Escribir "Gracias por utilizar el Bloc de Materias Escolares."
			De Otro Modo:
				Escribir ""
				Escribir "Opcion no valida."
		FinSegun
	Hasta Que opcion = 7	
FinAlgoritmo