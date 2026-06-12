const botao = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

botao.addEventListener("click", function() {
    const cultura = document.getElementById("cultura").value;
    const area = Number(document.getElementById("area").value);
    const espacamentoCm = Number(document.getElementById("espacamento").value);
    const sementesMetro = Number(document.getElementById("sementesMetro").value);

    if (area <= 0 || espacamentoCm <= 0 || sementesMetro <= 0) {
        resultado.style.display = "block";
        resultado.innerHTML = "Preencha todos os campos com valores maiores que zero.";
        return;
    }

    const areaMetros = area * 10000;
    const espacamentoMetros = espacamentoCm / 100;
    const metrosLinha = areaMetros / espacamentoMetros;
    const totalSementes = metrosLinha * sementesMetro;

    let pesoMilSementes = 0;
    let nomeCultura = "";

    if (cultura === "milho") {
        pesoMilSementes = 0.30;
        nomeCultura = "Milho";
    } else if (cultura === "soja") {
        pesoMilSementes = 0.18;
        nomeCultura = "Soja";
    } else if (cultura === "feijao") {
        pesoMilSementes = 0.25;
        nomeCultura = "Feijão";
    } else {
        pesoMilSementes = 0.04;
        nomeCultura = "Trigo";
    }

    const kgSementes = (totalSementes / 1000) * pesoMilSementes;
    const reserva = kgSementes * 1.10;

    resultado.style.display = "block";
    resultado.innerHTML =
        "<h3>Resultado do Plantio</h3>" +
        "<p><strong>Cultura:</strong> " + nomeCultura + "</p>" +
        "<p><strong>Área:</strong> " + area + " hectare(s)</p>" +
        "<p><strong>Total estimado:</strong> " + Math.round(totalSementes).toLocaleString("pt-BR") + " sementes</p>" +
        "<p><strong>Quantidade aproximada:</strong> " + kgSementes.toFixed(2) + " kg de sementes</p>" +
        "<p><strong>Com reserva de 10%:</strong> " + reserva.toFixed(2) + " kg</p>" +
        "<p>🌱 Planejar o plantio ajuda o produtor a economizar e evitar desperdício.</p>";
});
