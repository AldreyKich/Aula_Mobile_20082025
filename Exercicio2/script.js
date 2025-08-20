window.alunos = [];

window.calcularMedia = function () {
    const nomeEl = document.getElementById("nome");
    const nota1El = document.getElementById("nota1");
    const nota2El = document.getElementById("nota2");

    const nome = (nomeEl.value || "").trim();

    // Se digitado vírgula como separador decimal, converte para ponto
    const n1str = (nota1El.value || "").replace(",", ".");
    const n2str = (nota2El.value || "").replace(",", ".");

    const nota1 = Number(n1str);
    const nota2 = Number(n2str);

    if (!nome || n1str === "" || n2str === "" || Number.isNaN(nota1) || Number.isNaN(nota2)) {
        alert("Por favor, preencha todos os campos corretamente!");
        return;
    }

    if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10) {
        alert("As notas devem estar entre 0 e 10.");
        return;
    }

    const media = (nota1 + nota2) / 2;
    window.alunos.push([nome, nota1, nota2, media]);

    alert(
        `Aluno: ${nome}\n` +
        `Nota 1: ${nota1}\n` +
        `Nota 2: ${nota2}\n` +
        `Média: ${media.toFixed(2)}`
    );

    // Limpa para o próximo cadastro
    nomeEl.value = "";
    nota1El.value = "";
    nota2El.value = "";
    nomeEl.focus();
};
