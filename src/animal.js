class Animal {
  constructor(tipoAnimal, brinquedos) {
    this.tipoAnimal = tipoAnimal;
    this.brinquedos = brinquedos;
  }

  podeAdotar(brinquedosPessoa, ignorarOrdem = false) {
    if (ignorarOrdem) {
      return this.brinquedos.every(brinquedo => brinquedosPessoa.includes(brinquedo));
    } else {
   
      let indice = 0;
      for (let i = 0; i < brinquedosPessoa.length; i++) {
        if (brinquedosPessoa[i] === this.brinquedos[indice]) {
          indice++;
          if (indice === this.brinquedos.length) return true;
        }
      }
      return false;
    }
  }
}

export { Animal };