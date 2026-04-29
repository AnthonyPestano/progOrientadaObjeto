/* eslint-disable no-param-reassign */

export function abrirConta(cpf, saldo) {
  return {
    cpf,
    get saldo() { // propriedade: permite apenas leitura (encapsulamento)
      return saldo;
    },
    receberPix(valor) {
      if (valor > 0 ) {
        saldo += valor;
      }
    },
    pagarPix(valor) {
      if (valor > 0) {
        if (saldo > valor) {
          saldo -= valor;
        }
      }
    },
  };
}
