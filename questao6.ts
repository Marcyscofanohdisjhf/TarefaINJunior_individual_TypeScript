function retornarElemento<T> (array: T[], index: number): T {
 return array[index];
}

const numero = retornarElemento([10, 20, 30], 1);
console.log(numero);

const texto = retornarElemento(["a", "b", "c"], 0);
console.log(texto);