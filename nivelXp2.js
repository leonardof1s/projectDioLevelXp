victory = 200
defeat = 5

function match(victory, defeat){
    result = victory - defeat
    return result
}

level = match(victory, defeat)

function patent(level){
    if(level <= 10){
        patent = "ferro"
    }
    else if(level > 11 && level <= 20){
        patent =  "Bronze"
    }
    else if(level > 21 && level <=50){
        patent = "Prata"
    }
    else if(level > 51 && level <= 80){
        patent = "Ouro"
    }
    else if(level > 81 && level <= 90){
        patent = "Diamante"
    }
    else if(level > 91 && level <= 100){
        patent = "Lendario"
    }
    else{
        patent = "Imortal"
    }
   return `O Herói tem o saldo de ${level} vitorias e esta no nivel de ${patent}`
}

console.log(patent(level))