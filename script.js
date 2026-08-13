const dataPublicacao = document.getElementById("data-publicacao");

const hoje = new Date();

const dataFormatada = hoje.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
});

dataPublicacao.textContent = dataFormatada;