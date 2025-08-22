let listaAmigos = [];

function adicionarAmigo() {

    let nome = document.getElementById("amigo").value.trim();

    if (nome == "") {
        alert("Por favor, insira um nome.")
    }

    else {
        listaAmigos.push(nome);
        limparCampo();
        atualizarLista();
    }

    
}

function limparCampo() {
    nome = document.querySelector('amigo');
    nome ="";
}

function atualizarLista() {

    let divLista = document.getElementById('listaAmigos');
    divLista.innerHTML = '';

    for (let index = 0; index < listaAmigos.length; index++) {

        divLista.innerHTML += `<li>${listaAmigos[index]}</li>`;

    }

}

function sortearAmigo(){

    let nomeRandom = parseInt(Math.random() * listaAmigos.length);
    let divNome = document.getElementById('resultado');

    divNome.innerHTML = `${listaAmigos[nomeRandom]}`



}