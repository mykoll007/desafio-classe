// Criação da classe Heroi
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    // Método atacar
    atacar() {
        let ataque;

        // Determina o tipo de ataque baseado na propriedade tipo
        if (this.tipo === "mago") {
            ataque = "magia";
        } else if (this.tipo === "guerreiro") {
            ataque = "espada";
        } else if (this.tipo === "monge") {
            ataque = "artes marciais";
        } else if (this.tipo === "ninja") {
            ataque = "shuriken";
        } else {
            ataque = "ataque desconhecido";
        }

        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

// Exemplos de criação de heróis
const heroi1 = new Heroi("Artemis", 25, "mago");
const heroi2 = new Heroi("Leon", 30, "guerreiro");
const heroi3 = new Heroi("Shen", 22, "monge");
const heroi4 = new Heroi("Hattori", 28, "ninja");

// Testando o método atacar
heroi1.atacar(); // o mago atacou usando magia
heroi2.atacar(); // o guerreiro atacou usando espada
heroi3.atacar(); // o monge atacou usando artes marciais
heroi4.atacar(); // o ninja atacou usando shuriken
