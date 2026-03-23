async function buscarPokemon() {
    let nome = document.getElementById("pokemonNome").value.toLowerCase();
    let url = "https://pokeapi.co/api/v2/pokemon/" + nome;

    try {
        let resposta = await fetch(url);
        let dados = await resposta.json();

        let nomePokemon = dados.name;
        let tipos = dados.types.map(t => t.type.name).join(", ");
        let imagem = dados.sprites.front_default;

        let altura = dados.height / 10;
        let peso = dados.weight / 10;

        let habilidades = dados.abilities
            .map(a => a.ability.name)
            .join(", ");

        let stats = dados.stats
            .map(s => s.stat.name + ": " + s.base_stat)
            .join("<br>");

        document.getElementById("resultado").innerHTML =
            `<h2>${nomePokemon}</h2>
             <img src="${imagem}">
             <p><b>Tipos:</b> ${tipos}</p>
             <p><b>Altura:</b> ${altura} m</p>
             <p><b>Peso:</b> ${peso} kg</p>
             <p><b>Habilidades:</b> ${habilidades}</p>
             <p><b>Status:</b><br>${stats}</p>`;
    } catch (erro) {
        document.getElementById("resultado").innerHTML = "Pokémon não encontrado!";
    }
}

document.getElementById("resultado").innerHTML =
    `<div class="card">
        <h2>${nomePokemon}</h2>
        <img src="${imagem}">
        <p><b>Tipos:</b> ${tipos}</p>
        <p><b>Altura:</b> ${altura} m</p>
        <p><b>Peso:</b> ${peso} kg</p>
        <p><b>Descrição:</b> ${descricao}</p>
    </div>`;