function isPrime(num) {
  // Números menores que 2 nunca são primos
  if (num < 2) return false;

  // Testa divisores de 2 até a raiz quadrada de num
  // (não precisa testar além disso, pois um fator maior
  // sempre teria um "parceiro" menor já testado)
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false; // achou divisor -> não é primo
    }
  }

  return true; // não achou nenhum divisor -> é primo
}

module.exports = {isPrime};