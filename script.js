let pessoas = JSON.parse(localStorage.getItem("pessoas")) || [];

let editando = null;


function cadastrar(){

let nome = document.getElementById("nome").value;
let cpf = document.getElementById("cpf").value;
let nascimento = document.getElementById("nascimento").value;
let categoria = document.getElementById("categoria").value;
let observacao = document.getElementById("observacao").value;
let foto = document.getElementById("foto").files[0];


if(nome == ""){
alert("Digite o nome");
return;
}



function salvar(imagem){


let pessoa = {

nome,
cpf,
nascimento,
categoria,
observacao,
foto: imagem

};



if(editando !== null){

pessoas[editando] = pessoa;

editando = null;


}else{

pessoas.push(pessoa);

}



localStorage.setItem(
"pessoas",
JSON.stringify(pessoas)
);


mostrar();

limpar();


}



if(foto){

let leitor = new FileReader();


leitor.onload=function(){

salvar(leitor.result);

}


leitor.readAsDataURL(foto);


}else{

salvar("");

}


}



function mostrar(){


let lista = document.getElementById("lista");

lista.innerHTML="";


pessoas.forEach((p,index)=>{


lista.innerHTML += `

<div class="card">

<h3>${p.categoria}</h3>

<p><b>Nome:</b> ${p.nome}</p>

<p><b>CPF:</b> ${p.cpf}</p>

<p><b>Nascimento:</b> ${p.nascimento}</p>

<p><b>Observação:</b> ${p.observacao}</p>


${p.foto ? `<img src="${p.foto}">` : ""}


<br>


<button onclick="editar(${index})">
Editar
</button>


<button onclick="apagar(${index})">
Excluir
</button>


</div>

`;

});


}



function editar(index){

let p = pessoas[index];


document.getElementById("nome").value = p.nome;
document.getElementById("cpf").value = p.cpf;
document.getElementById("nascimento").value = p.nascimento;
document.getElementById("categoria").value = p.categoria;
document.getElementById("observacao").value = p.observacao;


editando = index;


window.scrollTo(0,0);

}



function apagar(index){

pessoas.splice(index,1);


localStorage.setItem(
"pessoas",
JSON.stringify(pessoas)
);


mostrar();

}



function limpar(){

document.getElementById("nome").value="";
document.getElementById("cpf").value="";
document.getElementById("nascimento").value="";
document.getElementById("observacao").value="";
document.getElementById("foto").value="";

}



mostrar();