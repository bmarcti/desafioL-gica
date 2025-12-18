let nomeHeroi = "Marcos"
let xpDoHeroi = 11500
let nivel = ""
let perfilHeroi = ("O herói " + nomeHeroi +  " está no nivel " + nivel)

// Laço for que executa apenas 1 vez
for (let contador = 0; contador < 1; contador++) {
    switch(true) {
        case (xpDoHeroi <= 1000):
            nivel = "Ferro"
            break
        case (xpDoHeroi > 1000 && xpDoHeroi <= 2000):
            nivel = "Bronze"
            break
        case (xpDoHeroi > 2000 && xpDoHeroi <= 5000):
            nivel = "Prata"
            break
        case (xpDoHeroi > 5000 && xpDoHeroi <= 7000):
            nivel = "Ouro"
            break
        case (xpDoHeroi > 7000 && xpDoHeroi <= 8000):
            nivel = "Platina"
            break
        case (xpDoHeroi > 8000 && xpDoHeroi <= 9000):
            nivel = "Ascendente"
            break
        case (xpDoHeroi > 9000 && xpDoHeroi <= 10000):
            nivel = "Imortal"
            break
        case (xpDoHeroi >= 10000):
            nivel = "Radiante"
            break
    }
}


console.log("O herói " + nomeHeroi +  " está no nivel " + nivel)