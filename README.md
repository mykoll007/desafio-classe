# 🛡️ Projeto: Classes de Heróis para Jogo de Aventura

Projeto desenvolvido como parte do bootcamp da **DIO (Digital Innovation One)**.  
O objetivo deste projeto é criar uma **classe genérica de herói**, capaz de representar diferentes tipos de personagens e realizar ataques personalizados.

---

## 🎯 Objetivo

- Criar uma classe `Heroi` que possua as seguintes **propriedades**:
  - `nome`
  - `idade`
  - `tipo` (ex: guerreiro, mago, monge, ninja)
- Implementar um **método `atacar()`** que exiba uma mensagem personalizada com base no tipo do herói.

---

## 🧩 Regras de Ataque

| Tipo de Herói | Ataque Exibido           |
|---------------|-------------------------|
| mago          | usou magia              |
| guerreiro     | usou espada             |
| monge         | usou artes marciais     |
| ninja         | usou shuriken           |

**Formato da mensagem de saída:**

o {tipo} atacou usando {ataque}


Exemplo:

mago atacou usando magia
guerreiro atacou usando espada


---

## 💻 Código Fonte (JavaScript)


class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;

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

// Exemplos de heróis
const heroi1 = new Heroi("Artemis", 25, "mago");
const heroi2 = new Heroi("Leon", 30, "guerreiro");
const heroi3 = new Heroi("Shen", 22, "monge");
const heroi4 = new Heroi("Hattori", 28, "ninja");

// Testando ataques
heroi1.atacar(); // o mago atacou usando magia
heroi2.atacar(); // o guerreiro atacou usando espada
heroi3.atacar(); // o monge atacou usando artes marciais
heroi4.atacar(); // o ninja atacou usando shuriken
📤 Exemplo de Saída

o mago atacou usando magia
o guerreiro atacou usando espada
o monge atacou usando artes marciais
o ninja atacou usando shuriken
🚀 Tecnologias Utilizadas
JavaScript

Node.js (opcional para execução local)

📚 Aprendizados
Criação de classes e objetos

Uso de métodos para encapsular comportamento

Estruturas de decisão (if / else if / else)

Organização e modularização do código

Prática de programação orientada a objetos em JavaScript

👨‍💻 Autor
Projeto desenvolvido por Mykoll
Bootcamp DIO