const API_KEY = "live_rUuAa9DxE5wA9LglZq0XN3e8F4KurwX5uufpA1sRr1vxUrvDqf1tNKC0SqCbkDUY";
const BASE_URL = "https://api.thedogapi.com/v1";


async function pesquisarRaca() {

    const inputRaca = document.getElementById('raca').value.trim();
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = '<p>Buscando...</p>'; 

    if (inputRaca === "") {
        resultadoDiv.innerHTML = '<p id="menssagem">Por favor, digite o nome de uma raça.</p>';
        return;
    }
    
    const idDaRaca = await encontrarIdDaRaca(inputRaca);

    if (!idDaRaca) {
        resultadoDiv.innerHTML = `<p id="menssagem">Raça "${inputRaca}" não encontrada. Tente um nome diferente.</p>`;
        return;
    }

    const dadosDaRaca = await buscarDetalhesDaRaca(idDaRaca);

    if (dadosDaRaca && dadosDaRaca.length > 0) {
        exibirResultado(dadosDaRaca[0]); 
    } else {
        resultadoDiv.innerHTML = `<p id="menssagem">Nenhuma imagem encontrada para a raça "${inputRaca}".</p>`;
    }
}

async function encontrarIdDaRaca(nomeRaca) {
    try {

        const url = `${BASE_URL}/breeds`;
        const response = await fetch(url, {
            headers: {
                'x-api-key': API_KEY
            }
        });
        
        const raças = await response.json();
        
        const nomeRacaNormalizado = nomeRaca.toLowerCase();

        const racaEncontrada = raças.find(raca => 
            raca.name.toLowerCase().includes(nomeRacaNormalizado)
        );

        return racaEncontrada ? racaEncontrada.id : null;

    } catch (error) {
        console.error("Erro ao buscar a lista de raças:", error);
        document.getElementById('resultado').innerHTML = '<p id="menssagem">Erro ao conectar com a API de raças.</p>';
        return null;
    }
}

async function buscarDetalhesDaRaca(breedId) {
    try {
        const url = `${BASE_URL}/images/search?breed_ids=${breedId}&limit=1`;
        const response = await fetch(url, {
            headers: {
                'x-api-key': API_KEY
            }
        });
        
        if (!response.ok) {
            throw new Error(`Erro HTTP! Status: ${response.status}`);
        }

        return await response.json();

    } catch (error) {
        console.error("Erro ao buscar a imagem da raça:", error);
        document.getElementById('resultado').innerHTML = '<p id="menssagem">Erro ao buscar detalhes da raça.</p>';
        return null;
    }
}

function exibirResultado(dados) {
    const resultadoDiv = document.getElementById('resultado');
    
    const raca = dados.breeds[0];

    if (!raca) {
        resultadoDiv.innerHTML = `<p>Não foi possível obter detalhes completos desta imagem.</p>`;
        return;
    }

    resultadoDiv.innerHTML = `
        <div class="card-raca">
            <img src="${dados.url}" alt="${raca.name}" class="imagem-raca">
            <h2>${raca.name}</h2>
            <p><strong>Temperamento:</strong> ${raca.temperament || 'Não informado'}</p>
            <p><strong>Tempo de vida:</strong> ${raca.life_span || 'Não informado'}</p>
            <p><strong>Criação:</strong> ${raca.bred_for || 'Não informado'}</p>
            <p><strong>Peso (métrica):</strong> ${raca.weight.metric || 'Não informado'}</p>
            <p><strong>Origem:</strong> ${raca.origin || 'Não informado'}</p>
        </div>
    `;
}