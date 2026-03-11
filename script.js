async function buscarCidade(){

let nomeCidade = document.getElementById("cidade").value;

let url = "https://servicodados.ibge.gov.br/api/v1/localidades/municipios";

let resposta = await fetch(url);

let cidades = await resposta.json();

let resultado = document.getElementById("resultado");

let cidadeEncontrada = cidades.find(c =>
    c.nome.toLowerCase() === nomeCidade.toLowerCase()
);

if(cidadeEncontrada){

resultado.innerHTML =
" Cidade encontrada: " + cidadeEncontrada.nome +
"<br> Estado: " + cidadeEncontrada.microrregiao.mesorregiao.UF.nome;

}else{

resultado.innerHTML = "Cidade não encontrada.";

}

}