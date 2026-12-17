let resposta = prompt("Você quer seguir para a area de Front-End ou para Back-End ?");

if (resposta =="F" || resposta =="f") {
    prompt("Você escolheu Front-End, você quer aprender React ou Vue?")
} else if (resposta == "B"|| resposta == "b" ) {
    prompt("Você escolheu Back-End. Você quer aprender C# OU Java?")
} else {
    alert("Essa opção não é válida! ")
};

let escolha = prompt("Você quer seguir se especializando ou quer se tornar um desenvolver Fullstack? digite [seguir] para seguir se especializando ou [fs] para escolher o caminho fullstack").toLowerCase();

if (escolha == "seguir") {
    alert("Você escolheu seguir, continue se  dedicando nessa sua área!")
} else if(escolha == "fs") {
    alert("você escolheu o caminho Fullstack")
} else {
    alert("opção inválida")
};

let listaTecnologias = [];
let parada = "ok"

let tecnologias = prompt("digite a tecnologia que você gostaria de se especializar ou de conhecer?").toLowerCase()


while (parada == "ok") {
    listaTecnologias.push(tecnologias)
    parada = prompt("tem mais alguma tecnologia que você gostaria de aprender? [Digite ok] para continuar")
    if (parada != "ok") {
        alert("Saindo...")
        parada = "parar";
        break
    }
    tecnologias = prompt("digite a tecnologia que você gostaria de se especializar ou de conhecer?").toLowerCase()
};

for (let i in listaTecnologias) {
    console.log(listaTecnologias[i])
}

