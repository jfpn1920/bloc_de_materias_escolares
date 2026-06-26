import java.util.ArrayList;
import java.util.Scanner;
public class bloc_de_materias_escolares {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        ArrayList<String> materias = new ArrayList<>();
        int total_materias = 0;
        int opcion;
        int posicion;
        String materia;
        String materia_buscar;
        String nueva_materia;
        boolean encontrada;
        //--------------------------------------------------//
        //--|menu_principal_de_bloc_de_materias_escolares|--//
        //--------------------------------------------------//
        while (true) {
            System.out.println();
            System.out.println("=====================================");
            System.out.println("     BLOC DE MATERIAS ESCOLARES");
            System.out.println("=====================================");
            System.out.println("1. Registrar materia");
            System.out.println("2. Mostrar materias");
            System.out.println("3. Buscar materia");
            System.out.println("4. Modificar materia");
            System.out.println("5. Eliminar materia");
            System.out.println("6. Contar materias");
            System.out.println("7. Salir");
            System.out.println("=====================================");
            System.out.print("Seleccione una opcion: ");
            opcion = teclado.nextInt();
            teclado.nextLine();
            switch (opcion) {
                //-------------------------------//
                //--|registrar_nuevas_materias|--//
                //-------------------------------//
                case 1:
                    if (total_materias < 100) {
                        System.out.println();
                        System.out.print("Ingrese el nombre de la materia: ");
                        materia = teclado.nextLine();
                        materias.add(materia);
                        total_materias++;
                        System.out.println();
                        System.out.println("Materia registrada correctamente.");
                    } else {
                        System.out.println();
                        System.out.println("No hay espacio para mas materias.");
                    }
                    break;
                //--------------------------------//
                //--|mostrar_todas_las_materias|--//
                //--------------------------------//
                case 2:
                    System.out.println();
                    System.out.println("========== LISTA DE MATERIAS ==========");
                    if (total_materias == 0) {
                        System.out.println("No hay materias registradas.");
                    } else {
                        for (int i = 0; i < total_materias; i++) {
                            System.out.println((i + 1) + ". " + materias.get(i));
                        }
                    }
                    break;
                //------------------------//
                //--|buscar_una_materia|--//
                //------------------------//
                case 3:
                    System.out.println();
                    System.out.print("Ingrese la materia que desea buscar: ");
                    materia_buscar = teclado.nextLine();
                    encontrada = false;
                    for (int i = 0; i < total_materias; i++) {
                        if (materias.get(i).equalsIgnoreCase(materia_buscar)) {
                            encontrada = true;
                            System.out.println();
                            System.out.println(
                                "Materia encontrada en la posicion: "
                                + (i + 1)
                            );
                        }
                    }
                    if (!encontrada) {
                        System.out.println();
                        System.out.println("La materia no existe.");
                    }
                    break;
                //---------------------------//
                //--|modificar_una_materia|--//
                //---------------------------//
                case 4:
                    System.out.println();
                    System.out.print(
                        "Ingrese el numero de la materia a modificar: "
                    );
                    posicion = teclado.nextInt();
                    teclado.nextLine();
                    if (posicion >= 1 && posicion <= total_materias) {
                        System.out.println();
                        System.out.println(
                            "Materia actual: "
                            + materias.get(posicion - 1)
                        );
                        System.out.print("Ingrese el nuevo nombre: ");
                        nueva_materia = teclado.nextLine();
                        materias.set(posicion - 1, nueva_materia);
                        System.out.println();
                        System.out.println(
                            "Materia modificada correctamente."
                        );
                    } else {
                        System.out.println();
                        System.out.println("Posicion invalida.");
                    }
                    break;
                //--------------------------//
                //--|eliminar_una_materia|--//
                //--------------------------//
                case 5:
                    System.out.println();
                    System.out.print(
                        "Ingrese el numero de la materia a eliminar: "
                    );
                    posicion = teclado.nextInt();
                    teclado.nextLine();
                    if (posicion >= 1 && posicion <= total_materias) {
                        //--------------------------------------//
                        //--|eliminar_la_materia_seleccionada|--//
                        //--------------------------------------//
                        materias.remove(posicion - 1);
                        total_materias--;
                        System.out.println();
                        System.out.println(
                            "Materia eliminada correctamente."
                        );
                    } else {
                        System.out.println();
                        System.out.println("Posicion invalida.");
                    }
                    break;
                //---------------------//
                //--|contar_materias|--//
                //---------------------//
                case 6:
                    System.out.println();
                    System.out.println(
                        "Total de materias registradas: "
                        + total_materias
                    );
                    break;
                //------------------------------//
                //--|salir_del_menu_principal|--//
                //------------------------------//
                case 7:
                    System.out.println();
                    System.out.println(
                        "Gracias por utilizar el Bloc de Materias Escolares."
                    );
                    teclado.close();
                    return;
                default:
                    System.out.println();
                    System.out.println("Opcion no valida.");
                    break;
            }
        }
    }
}