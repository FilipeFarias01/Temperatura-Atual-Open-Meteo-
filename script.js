const botao = document.getElementById("buscar");
const selectCidade = document.getElementById("cidade");
const resultado = document.getElementById("resultado");

botao.addEventListener("click", buscarClima);

function buscarClima() {

    const coordenadas = selectCidade.value;

    const [latitude, longitude] = coordenadas.split(",");

    const nomeCidade =
        selectCidade.options[selectCidade.selectedIndex].text;

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    fetch(url)
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error("Erro na consulta");
            }

            return resposta.json();
        })

        .then(data => {

            const temperatura = data.current_weather.temperature;

            let icone;
            let fundo;

            if (temperatura < 15) {
                icone = "❄️";
                fundo = "linear-gradient(180deg, #2193b0, #6dd5ed)";
            } 
            else if (temperatura < 25) {
                icone = "🌤️";
                fundo = "linear-gradient(180deg, #74ebd5, #ACB6E5)";
            } 
            else {
                icone = "☀️";
                fundo = "linear-gradient(180deg, #ff9966, #ff5e62)";
            }

            document.body.style.background = fundo;

            resultado.innerHTML = `
                <h2>${nomeCidade}</h2>

                <h3>Temperatura atual</h3>

                <p>${temperatura} °C</p>

                <div style="font-size: 60px;">
                    ${icone}
                </div>
            `;
        })

        .catch(erro => {

            resultado.innerHTML = `
                <p>Não foi possível consultar os dados do clima.</p>
            `;

            console.error(erro);
        });
}
