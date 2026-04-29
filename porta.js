/* eslint-disable prefer-const */
/* eslint-disable no-unused-vars */

// 3 modos de implementar:
// 2. Classes
// 3 Objetos literais (parecido com JSON)
let aberta = true;

export const porta = { // objeto literal {}
  trancada: true, // atributo
  aberta: false,
  get fechada() { // propriedade
    return !this.aberta;
  },
  destrancar() { // métodos
    this.trancada = false;
  },
  abrir() {
    if (!this.trancada) {
      this.aberta = true;
    }
  },
};
