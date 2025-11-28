// // Glosario – Actividad de Investigación (TypeScript)
// // 1. string

// // Definición:
// // Tipo de dato que representa texto.

// // Ejemplo:

// let productName: string = "Laptop";

// // 2. number

// // Definición:
// // Tipo numérico para valores enteros o decimales.

// // Ejemplo:

// let productPrice: number = 1500;

// // 3. Union Type

// // Definición:
// // Permite que una variable acepte más de un tipo definido.

// // Ejemplo:

// let productId: string | number;

// productId = "A-203";
// productId = 1022;

// // 4. Interface

// // Definición:
// // Estructura que define la forma exacta que debe tener un objeto (propiedades y tipos).

// // Ejemplo:

// interface Product {
//   name: string;
//   price: number;
// }

// let myProduct: Product = {
//   name: "Mouse",
//   price: 25
// };

// // 5. Función Tipada

// // Definición:
// // Función donde se especifican los tipos de los parámetros y el tipo del valor retornado.

// // Ejemplo:

// function updateStock(currentStock: number, quantityChange: number): number {
//   return currentStock + quantityChange;
// }

// // 6. Tipo de Retorno void

// // Definición:
// // Indica que una función no devuelve ningún valor.

// // Ejemplo:

// function printMessage(msg: string): void {
//   console.log(msg);
// }

// // 7. Tipo Literal

// // Definición:
// // Tipo que restringe una variable a un conjunto de valores exactos.

// // Ejemplo:

// let orderStatus: "pending" | "shipped" | "delivered";
// orderStatus = "pending";

// // 8. Enum

// // Definición:
// // Colección de constantes con nombre para representar valores relacionados.

// // Ejemplo:

// enum LogLevel {
//   Info = "Info",
//   Warning = "Warning",
//   Error = "Error"
// }

// // 9. Función con Enum

// // Definición:
// // Función que recibe un enum como parámetro para asegurar que solo se usen valores válidos.

// // Ejemplo:

// function logMessage(level: LogLevel, message: string): void {
//   console.log(`[${level}] ${message}`);
// }