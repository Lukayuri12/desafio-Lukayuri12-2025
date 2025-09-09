import { Animal } from "./animal.js";

class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: new Animal("cão", ["RATO", "BOLA"]),
      Mimi: new Animal("gato", ["BOLA", "LASER"]),
      Fofo: new Animal("gato", ["BOLA", "RATO", "LASER"]),
      Zero: new Animal("gato", ["RATO", "BOLA"]),
      Bola: new Animal("cão", ["CAIXA", "NOVELO"]),
      Bebe: new Animal("cão", ["LASER", "RATO", "BOLA"]),
      Loco: new Animal("jabuti", ["SKATE", "RATO"]),
    };

    this.brinquedosValidos = [
      "RATO",
      "BOLA",
      "LASER",
      "CAIXA",
      "NOVELO",
      "SKATE",
    ];
  }

  verificarConflitoBrinquedosGato(animal, nomesAdotados) {
    if (animal.tipoAnimal !== "gato") return false;

    const brinquedosAdotados = nomesAdotados
      .map(nome => this.animais[nome].brinquedos)
      .flat();

    return animal.brinquedos.some(brinquedo => brinquedosAdotados.includes(brinquedo));
  }

  pessoaPodeAdotarLoco(animal, brinquedosPessoa, nomesAdotados) {
    const temTodosBrinquedos = animal.podeAdotar(brinquedosPessoa, true); 
    const jaTemOutroAnimal = nomesAdotados.length > 0;
    return temTodosBrinquedos && jaTemOutroAnimal;
  }

  validarAnimais(nomesAnimais) {
    if (new Set(nomesAnimais).size !== nomesAnimais.length) {return { erro: "Animal inválido" };}
    for (const nome of nomesAnimais) {
      if (!this.animais[nome]) {
        return { erro: "Animal inválido" };
      }
    }
    return null;
  }

  validarBrinquedos(pessoa1, pessoa2) {
    if (new Set(pessoa1).size !== pessoa1.length || new Set(pessoa2).size !== pessoa2.length) {
      return { erro: "Brinquedo inválido" };
    }
    const todosBrinquedos = [...pessoa1, ...pessoa2];
    for (const brinquedo of todosBrinquedos) {
      if (!this.brinquedosValidos.includes(brinquedo)) {
        return { erro: "Brinquedo inválido" };
      }
    }
    return null;
  }

  validarAdocao(nomesAnimais, pessoa1, pessoa2) {
    const adotadosPessoa1 = [];
    const adotadosPessoa2 = [];
    for (const nome of nomesAnimais) {
      const animal = this.animais[nome];
      let pessoa1apta = adotadosPessoa1.length < 3;
      let pessoa2apta = adotadosPessoa2.length < 3;
      if (animal.tipoAnimal === "gato") {
        if (this.verificarConflitoBrinquedosGato(animal, adotadosPessoa1)) pessoa1apta = false;
        if (this.verificarConflitoBrinquedosGato(animal, adotadosPessoa2)) pessoa2apta = false;
      }
      if (animal.tipoAnimal === "jabuti") {
        pessoa1apta = pessoa1apta && this.pessoaPodeAdotarLoco(animal, pessoa1, adotadosPessoa1);
        pessoa2apta = pessoa2apta && this.pessoaPodeAdotarLoco(animal, pessoa2, adotadosPessoa2);
        if (pessoa1apta && !pessoa2apta) {
          adotadosPessoa1.push(nome);
        } else if (pessoa2apta && !pessoa1apta) {
          adotadosPessoa2.push(nome);
        }
        continue;
      }
      pessoa1apta = pessoa1apta && animal.podeAdotar(pessoa1);
      pessoa2apta = pessoa2apta && animal.podeAdotar(pessoa2);
      if (pessoa1apta && pessoa2apta) {
        continue;
      } else if (pessoa1apta) {
        adotadosPessoa1.push(nome);
      } else if (pessoa2apta) {
        adotadosPessoa2.push(nome);
      }
    }
    return { adotadosPessoa1, adotadosPessoa2 };
  }

  gerarResultado(nomesAnimais, adotadosPessoa1, adotadosPessoa2) {
    const resultado = [];
    for (const nome of [...nomesAnimais].sort()) {
      const destino = adotadosPessoa1.includes(nome)
        ? "pessoa 1"
        : adotadosPessoa2.includes(nome)
        ? "pessoa 2"
        : "abrigo";
      resultado.push(`${nome} - ${destino}`);
    }
    return resultado;
  }

  separarEmArray(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const pessoa1 = brinquedosPessoa1.split(",").map((s) => s.trim().toUpperCase());
    const pessoa2 = brinquedosPessoa2.split(",").map((s) => s.trim().toUpperCase());
    const nomesAnimais = ordemAnimais.split(",").map((s) => s.trim());
    return { pessoa1, pessoa2, nomesAnimais };
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const { pessoa1, pessoa2, nomesAnimais } = this.separarEmArray(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais);
    const erroAnimais = this.validarAnimais(nomesAnimais);
    if (erroAnimais) return erroAnimais;
    const erroBrinquedos = this.validarBrinquedos(pessoa1, pessoa2);
    if (erroBrinquedos) return erroBrinquedos;
    const { adotadosPessoa1, adotadosPessoa2 } = this.validarAdocao(nomesAnimais, pessoa1, pessoa2);
    const resultado = this.gerarResultado(nomesAnimais, adotadosPessoa1, adotadosPessoa2);
    return { lista: resultado };
  }
}
export { AbrigoAnimais };