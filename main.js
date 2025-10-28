function Jogo(titulo, desenvolvedora){
    this.titulo = titulo;
    this.desenvolvedora = desenvolvedora;
}

function XboxGame(titulo, desenvolvedora, genero, valor){
    Jogo.call(this, titulo, desenvolvedora);
    this.genero = genero;
    this.valor = valor;
}

function PlayStationGame(titulo, desenvolvedora, genero, valor){
    Jogo.call(this, titulo, desenvolvedora);
    this.genero = genero;
    this.valor = valor;
}

function NintendoGame(titulo, desenvolvedora, genero, valor){
    Jogo.call(this, titulo, desenvolvedora);
    this.genero = genero;
    this.valor = valor;
}

const xbox = new XboxGame("forza horizon 5", "Playground Games", "Ação e Aventura", 299.90);
const ps5 = new PlayStationGame("Spider-Man", " Insomniac Games", "Ação e Aventura", 349.90);
const nintendo = new NintendoGame("zelda breath of the wild", "nintendo Entertainment Planning", "Ação e Aventura", 299);

console.log(xbox);
console.log(ps5);
console.log(nintendo);