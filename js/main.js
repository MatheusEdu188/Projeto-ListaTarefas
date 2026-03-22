import { salvarLocalStorage } from "./utils.js";





let lista = JSON.parse(localStorage.getItem("lista"));



if(!lista || lista.length === 0){
    lista = [
        {
            titulo: "cozinha",
            prioridade: "baixa",
            concluida: false
        }
    ]

    salvarLocalStorage("lista", lista);
}




console.log(lista);



const btnAdcTarefa = document.getElementById('btn-adc-tarefa');
const modalAdc = document.getElementById("modal-adc");
const btnFecharModal = document.getElementById("btn-fechar");

/*modal*/

btnAdcTarefa.addEventListener("click", ()=>{
    modalAdc.style.display = "flex";
    renderizarTarefas("todos")
    console.log(lista);
    

})


btnFecharModal.addEventListener("click", ()=>{
    modalAdc.style.display = "none";
})




/*renderizar itens*/


let listaAtual = lista;



const ulTarefas = document.getElementById("ul-tarefas");


function renderizarTarefas(tipo){
    ulTarefas.innerHTML = "";
    lista.forEach((li, index)=>{
        if(tipo === "todos" || li.prioridade === tipo){
            const liItem = document.createElement("li");
            liItem.innerHTML = li.titulo;
            liItem.classList.add(li.prioridade);
            liItem.dataset.index = index
            if(li.concluida){
                liItem.classList.add("concluida");
            }

            ulTarefas.appendChild(liItem);
        }

    })
}


renderizarTarefas("todos");




















/*adc tarefa*/









const inputTarefa = document.getElementById("input-tarefa");
const btnAdicionarAlista = document.getElementById("btnAdicionarAlista");
const selectPrioridade = document.getElementById("select-prioridade");


btnAdicionarAlista.addEventListener("click", ()=>{
    const itemLi = {
        titulo: `${inputTarefa.value}`,
        prioridade: `${selectPrioridade.value}`,
        concluida: false
    };

    lista.push(itemLi)


    salvarLocalStorage("lista", lista);

    renderizarTarefas("todos")
    console.log(lista);
})




/*filtrar pesquisa*/



const tipoItensPesquisa = document.getElementById("tipo-itens-pesquisa");

tipoItensPesquisa.addEventListener("input", ()=>{
    const resultado = tipoItensPesquisa.value;
    renderizarTarefas(resultado);
});



/*marcar concluida*/



ulTarefas.addEventListener("click", (e)=>{
    const li = e.target.closest("li");
    if(!li) return;

    const index = li.dataset.index;

    lista[index].concluida = !lista[index].concluida;

    

    salvarLocalStorage("lista", lista)
    renderizarTarefas("todos")
    
    
})