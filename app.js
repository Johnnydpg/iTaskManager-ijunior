"use strict";
console.log("rodando js");
class Tarefa {
    tarefa;
    descricao;
    constructor(tarefa, descricao) {
        this.tarefa = tarefa;
        this.descricao = descricao;
    }
    renderizar() {
        const li = document.createElement('li');
        li.classList.add("tarefa");
        if (this.descricao !== "") {
            li.innerHTML = `
                <input type = "checkbox">
                <strong>${this.tarefa}</strong>
                <p>${this.descricao}</p>
                `;
        }
        else {
            li.innerHTML = `
                <input type = "checkbox">
                <strong>${this.tarefa}</strong>
                `;
        }
        return li;
    }
}
const btn = document.getElementById('botao');
btn.addEventListener('click', () => {
    console.log("Cliquei");
    const inputTarefa = document.getElementById('tarefaInput');
    const inputDescricao = document.getElementById('descricaoInput');
    const novaTarefa = new Tarefa(inputTarefa.value, inputDescricao.value);
    document.getElementById('tarefas')?.appendChild(novaTarefa.renderizar());
});
