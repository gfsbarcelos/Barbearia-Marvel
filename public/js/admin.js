// const answer = document.querySelector("tbody");

// form.addEventListener("", async (e)=>{
//     try { //tratamento de erros
//         const resposta = await fetch("http://localhost:3000/agendamentos", { //grava no banco e dá retorno
//             method: "GET", 
//             headers: {"Content-Type": "application/json"},
//             body: JSON.stringify({//TRANSFORMA JSON EM STRING

//             })
//         });
        
//         const resultado = await resposta.text();

//         alert(resultado);

//     } catch (error) {

//         alert("Erro ao enviar o agendamento: " + error);
//     }
// });



/* const tabela = document.querySelector("#bookingsTable tbody");

// Função para carregar todos os agendamentos
async function carregarAgendamentos() {
    try {
        const resposta = await fetch("http://localhost:3000/agendamentos");
        const agendamentos = await resposta.json();

        tabela.innerHTML = ""; // limpa a tabela

        agendamentos.forEach((ag) => {
            const linha = document.createElement("tr");

            linha.innerHTML = `
                <td>${ag.nome}</td>
                <td>${ag.telefone}</td>
                <td>${ag.servico}</td>
                <td>${ag.data}</td>
                <td>${ag.horario}</td>
                <td>
                    <button class="editar" data-id="${ag.id}">Editar</button>
                    <button class="excluir" data-id="${ag.id}">Delete</button>
                </td>
            `;

            tabela.appendChild(linha);
        });

    } catch (error) {
        console.error("Erro ao carregar agendamentos:", error);
        alert("Não foi possível carregar os agendamentos.");
    }
}

// Função para excluir um agendamento
async function excluirAgendamento(id) {
    if (!confirm("Deseja realmente excluir este agendamento?")) return;

    try {
        const resposta = await fetch(`http://localhost:3000/agendamentos/${id}`, {
            method: "DELETE",
        });

        const resultado = await resposta.text();
        alert(resultado);
        carregarAgendamentos(); // recarrega a tabela
    } catch (error) {
        alert("Erro ao excluir: " + error);
    }
}

// Detecta cliques nos botões da tabela
tabela.addEventListener("click", (e) => {
    if (e.target.classList.contains("excluir")) {
        const id = e.target.getAttribute("data-id");
        excluirAgendamento(id);
    }
    if (e.target.classList.contains("editar")) {
        const id = e.target.getAttribute("data-id");
        const novoHorario = prompt("Digite o novo horário (HH:MM):");
        if (novoHorario) editarAgendamento(id, novoHorario);
    }
});

// Função para editar (mudar horário)
async function editarAgendamento(id, novoHorario) {
    try {
        const resposta = await fetch(`http://localhost:3000/agendamentos/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ horario: novoHorario }),
        });

        const resultado = await resposta.text();
        alert(resultado);
        carregarAgendamentos();
    } catch (error) {
        alert("Erro ao editar: " + error);
    }
}

// Carrega tudo ao abrir a página
carregarAgendamentos();
 */


//------------------------------------------------------------------------------
// Espera o carregamento completo do DOM antes de executar o codigo
document.addEventListener("DOMContentLoaded", async () => {
    // Seleciona o corpo da tabela onde os agendamentos serÃ£o exibidos
    const tbody = document.querySelector("#bookingsTable tbody");

    // Função que busca os agendamentos no servidor e exibe na tabela
    async function carregarAgendamentos() {
        // Limpa a tabela antes de inserir os novos dados
        tbody.innerHTML = "";
        try {
            // Faz uma requisiÃ§Ã£o GET para o backend local
            const res = await fetch("https://barbearia-marvel-mkyh.onrender.com/agendamentos");
            const agendamentos = await res.json();

            // Percorre cada agendamento retornado e cria uma linha na tabela
            agendamentos.forEach(a => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${a.nome}</td>
                    <td>${a.telefone}</td>
                    <td>${a.servico}</td>
                    <td>${a.data}</td>
                    <td>${a.horario}</td>
                    <td>
                        <button class="edit-btn" data-id="${a.id}">Editar</button>
                        <button class="delete-btn" data-id="${a.id}">Deletar</button>
                    </td>
                `;
                // Adiciona a linha na tabela
                tbody.appendChild(tr);
            });

            // Depois de criar as linhas, adiciona os eventos nos botÃµes
            adicionarEventos();
        } catch (erro) {
            alert("Erro ao carregar os agendamentos: " + erro);
        }
    }

    // FunÃ§Ã£o que adiciona os eventos aos botÃµes de editar e deletar
    function adicionarEventos() {

        // --- DELETE ---
        // Seleciona todos os botÃµes de deletar e adiciona evento de clique
        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = btn.dataset.id;

                // Confirma antes de deletar
                if (confirm("Deseja realmente deletar este agendamento?")) {
                    try {
                        const res = await fetch(`https://barbearia-marvel-mkyh.onrender.com/agendamentos/${id}`, {
                            method: "DELETE"
                        });
                        const texto = await res.text();
                        alert(texto);
                        // Recarrega a lista apÃ³s deletar
                        carregarAgendamentos();
                    } catch (erro) {
                        alert("Erro ao deletar: " + erro);
                    }
                }
            });
        });

        // --- PATCH ---
        // Permite editar o horÃ¡rio do agendamento (pode mudar depois para editar mais campos)
        document.querySelectorAll(".edit-btn").forEach(btn => {
            btn.addEventListener("click", async () => {
                const id = btn.dataset.id;
                const novoHorario = prompt("Digite o novo horário (HH:MM):");

                if (novoHorario) {
                    try {
                        const res = await fetch(`https://barbearia-marvel-mkyh.onrender.com/agendamentos/${id}`, {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ horario: novoHorario })
                        });
                        const texto = await res.text();
                        alert(texto);
                        // Recarrega a lista apÃ³s atualizar
                        carregarAgendamentos();
                    } catch (erro) {
                        alert("Erro ao atualizar: " + erro);
                    }
                }
            });
        });
    }

    // Quando a pÃ¡gina carregar, busca e exibe todos os agendamentos
    carregarAgendamentos();
});
