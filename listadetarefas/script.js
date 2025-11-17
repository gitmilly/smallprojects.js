//Função para adicionar tarefa ao clicar no botão.
function adicionarTarefa(){
     //Campo para o usuario digitar a tarefa.
     let inputtarefa = document.getElementById("inputTarefa")
     //.value para pegar apenas o conteudo digitado.
     let tarefa = inputtarefa.value 
    //se o campo estiver vazio, mostrar alert de ERROR, trim() para remover espaços em branco
     if(tarefa.trim() == ""){
            alert('[ERROR] Digite algo!')
            return;
         }
     //mensagem para apos adicionar uma tarefa.
     let mensagem = "Tarefa adicionada com sucesso!";
         document.getElementById("mensagem").textContent = mensagem;

     //variavel para listar o conteudo.
     let listatarefas = document.getElementById("listatarefas")
     let novatarefa = document.createElement("li")
        //colocar o texto dentro da lista no html
         novatarefa.textContent = tarefa
        //adicionar itens novos na lista (adiciona dentro da ul)
         listatarefas.appendChild(novatarefa)
        //campo sem nada para apagar o que foi digitado anteriormente 
         inputtarefa.value = ""

}
