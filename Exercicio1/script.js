let carros = ["Uno", "Fusca", "Monza", "Palio"];

function inserir() {
    let novocarro = prompt("Digite um nome de um carro para adicionar a array:");
    if (novocarro && novocarro.trim() !== "") {
        carros.push(novocarro.trim());
        alert("Nome adicionado com sucesso!\nLista atual: " + carros.join(", "));
    } else {
        alert("Nenhum nome válido foi digitado.");
    }
}

function listar() {
    if (carros.length > 0) {
        alert("Lista de carros:\n" + carros.join(", "));
    } else {
        alert("A lista está vazia.");
    }
}
function buscarCarros() {
    alert("Lista atual de carros: " + carros.join(", "));
    let carrosBusca = prompt("Digite o nome do carro que deseja o índice:");
    if (carrosBusca && carrosBusca.trim() !== "") {
        let indice = carros.indexOf(carrosBusca.trim());
        if (indice !== -1) {
            alert(`O carro "${carrosBusca}" está no índice ${indice} da array.`);
        } else {
            alert(`O carro "${carrosBusca}" não foi encontrado.`);
        }
    } else {
        alert("Nenhum carro válido foi digitado.");
    }
}