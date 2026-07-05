"use strict";
console.log("rodando js");
class Tarefa {
    tarefa;
    descricao;
    data;
    hora;
    constructor(tarefa, descricao) {
        this.tarefa = tarefa;
        this.descricao = descricao;
        this.data = new Date();
        this.hora = new Date();
    }
    renderizar() {
        const li = document.createElement('li');
        li.classList.add("tarefa");
        if (this.descricao !== "") {
            li.innerHTML = `
                <input type = "checkbox">
                <strong>${this.tarefa}</strong>
                <p>${this.descricao}</p>
                <small>${this.data.toLocaleDateString()}</small>
                <small>${this.hora.toLocaleTimeString()}</small>
                `;
        }
        else {
            li.innerHTML = `
                <input type = "checkbox">
                <strong>${this.tarefa}</strong>
                <small>${this.data.toLocaleDateString()}</small>
                <small>${this.hora.toLocaleTimeString()}</small>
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
