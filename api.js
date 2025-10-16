function getQuery(name) {
    fetch(`https://restcountries.com/v3.1/name/${name}`)
    .then(response => {
        if (!response.ok) {
            throw new Error(`Erro no then: ${response.status}`)
        } 
        return response.json()

    })
    .then(data => {
        data.slice(0, 5).forEach(country => {
            console.log(`País: ${country.name.common}`);
            console.log(`Capital: ${country.capital?.[0] || 'Não informada'}`);
        });
    })
    .catch(error => {
        console.error(`Erro ao consumir a API: ${error}`);
    })
}

// getQuery("France");


async function getQuery2(name) {
    API_URL = `https://restcountries.com/v3.1/`
    try {
        const response = await fetch(`${API_URL}name/${name}`);
        if (!response.ok) {
            throw new Error(`Requisição errada ou não existe: ${response.status}`)
        }
        const data = await response.json();
        data.slice(0, 5).forEach(country => {
            console.log(`País: ${country.name.common}`);
            console.log(`Nome Oficial: ${country.name.official}`);
            console.log(`Capital: ${country.capital}`);
            console.log(`Continente: ${country.subregion}`);
            // console.log(`Idioma: ${country.languages.}`); 
        });
        console.log(data)
    } catch (error) {
        console.error(error);
    }
};

// getQuery2("Deutschland")


async function pesquisarPaís() {
    const searchId = document.getElementById("searchId")
    const result = document.getElementById("result")
    const name = searchId.value.trim();
    const API_URL = `https://restcountries.com/v3.1`

    result.innerHTML = " ";

    if (!name) {
        console.error("Por favor digite um país!");
        result.innerHTML = "<p>Por favor digite um nome para pesquisa!</p>"
    }

    try {
        const response = await fetch(`${API_URL}/name/${name}`)
        if (!response.ok) {
            throw new Error(`Erro ao receber requisição: ${response.status}`)
        }
        const data = await response.json();
        data.slice(0, 5).forEach(country => {
            const countryCard = document.createElement("div");
            countryCard.classList.add("country-card")
            countryCard.innerHTML = `
            <img src="${country.flags?.png}" />
            <h2>${country.name.common}</h2>
            <p>Nome Oficial:${country.name.official}</p>
            <p>Capital:${country.capital?.[0] || "Não informado"}</p>
            <p>Região:${country.region}</p>
            <p>Continente:${country.subregion}</p>`
            result.appendChild(countryCard)
        })
        console.log(result);

    } catch (error) {
        console.error(error);
    }
}



document.getElementById("buscar").addEventListener("click", pesquisarPaís)
document.getElementById("searchId").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        pesquisarPaís()
    }
})

