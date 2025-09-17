// JavaScript puro para lista de tarefas
document.addEventListener('DOMContentLoaded', function () {
  let tarefas = [
    { id: 1, nome: 'Estudar Angular', concluida: false },
    { id: 2, nome: 'Preparar o roteiro do trabalho', concluida: true },
    { id: 3, nome: 'Apresentar o projeto', concluida: false },
  ];
  let filtro = 'todas';

  const inputNovaTarefa = document.getElementById('inputNovaTarefa');
  const btnAdicionar = document.getElementById('btnAdicionar');
  const listaTarefas = document.getElementById('listaTarefas');
  const tarefasRestantesSpan = document.getElementById('tarefasRestantes');
  const btnTodas = document.getElementById('btnTodas');
  const btnAtivas = document.getElementById('btnAtivas');
  const btnCompletas = document.getElementById('btnCompletas');
  const msgVazia = document.getElementById('msgVazia');

  function renderTarefas() {
    let tarefasFiltradas = [];
    switch (filtro) {
      case 'ativas':
        tarefasFiltradas = tarefas.filter(t => !t.concluida);
        break;
      case 'completas':
        tarefasFiltradas = tarefas.filter(t => t.concluida);
        break;
      default:
        tarefasFiltradas = tarefas;
    }

    listaTarefas.innerHTML = '';
    if (tarefasFiltradas.length === 0) {
      msgVazia.style.display = 'block';
    } else {
      msgVazia.style.display = 'none';
      tarefasFiltradas.forEach(tarefa => {
        const li = document.createElement('li');
        li.className = 'flex items-center justify-between bg-slate-700 p-4 rounded-lg transition-all hover:bg-slate-600';

        const div = document.createElement('div');
        div.className = 'flex items-center';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = tarefa.concluida;
        checkbox.className = 'w-5 h-5 rounded-full text-sky-500 bg-slate-800 border-slate-600 focus:ring-sky-600 cursor-pointer';
        checkbox.addEventListener('change', () => alternarStatus(tarefa.id));

        const span = document.createElement('span');
        span.textContent = tarefa.nome;
        span.className = 'ml-4 text-white text-lg';
        if (tarefa.concluida) {
          span.classList.add('line-through', 'text-slate-500');
        }

        div.appendChild(checkbox);
        div.appendChild(span);

        const btnRemover = document.createElement('button');
        btnRemover.className = 'text-slate-500 hover:text-red-500 transition-colors';
        btnRemover.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M18 19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V7H4V5h16v2h-1v12M6 7v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V7H6m2-2v0Zm0 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1h2V4a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3v1h2Z"/></svg>`;
        btnRemover.addEventListener('click', () => removerTarefa(tarefa.id));

        li.appendChild(div);
        li.appendChild(btnRemover);
        listaTarefas.appendChild(li);
      });
    }

    // Atualiza contador de tarefas restantes
    const restantes = tarefas.filter(t => !t.concluida).length;
    if (restantes === 0) {
      tarefasRestantesSpan.textContent = '🎉 Nenhuma tarefa pendente!';
        mostrarRecompensa();
    } else if (restantes === 1) {
      tarefasRestantesSpan.textContent = '1 tarefa restante';
      esconderRecompensa();
    } else {
      tarefasRestantesSpan.textContent = `${restantes} tarefas restantes`;
      esconderRecompensa();
    }

    function mostrarRecompensa() {
      let recompensa = document.getElementById('recompensa');
        if (!recompensa) {
          recompensa = document.createElement('div');
          recompensa.id = 'recompensa';
          recompensa.className = 'text-center mt-8 text-2xl text-sky-400';
          recompensa.style.position = 'fixed';
          recompensa.style.top = '50%';
          recompensa.style.left = '50%';
          recompensa.style.transform = 'translate(-50%, -50%)';
          recompensa.style.zIndex = '9999';
          recompensa.style.background = 'rgba(30,41,59,0.95)';
          recompensa.style.padding = '2rem';
          recompensa.style.borderRadius = '1rem';
          recompensa.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
          recompensa.innerHTML = `
            <div style="font-size:2rem;">🥳 Parabéns! Você concluiu tudo!</div>
            <div style="margin-top:1rem;">Agora você pode relaxar!</div>
          `;
          document.body.appendChild(recompensa);
        } else {
          recompensa.style.display = 'block';
        }
    }

    function esconderRecompensa() {
      const recompensa = document.getElementById('recompensa');
      if (recompensa) recompensa.style.display = 'none';
    }
  }

  function adicionarTarefa() {
    const novoNome = inputNovaTarefa.value.trim();
    if (novoNome) {
      const novaTarefa = {
        id: Date.now(),
        nome: novoNome,
        concluida: false,
      };
      tarefas.push(novaTarefa);
      inputNovaTarefa.value = '';
      renderTarefas();
    }
  }

  function removerTarefa(id) {
    tarefas = tarefas.filter(t => t.id !== id);
    renderTarefas();
  }

  function alternarStatus(id) {
    tarefas = tarefas.map(t =>
      t.id === id ? { ...t, concluida: !t.concluida } : t
    );
    renderTarefas();
  }

  btnAdicionar.addEventListener('click', adicionarTarefa);
  inputNovaTarefa.addEventListener('keyup', function (e) {
    if (e.key === 'Enter') adicionarTarefa();
  });

  btnTodas.addEventListener('click', function () {
    filtro = 'todas';
    renderTarefas();
  });
  btnAtivas.addEventListener('click', function () {
    filtro = 'ativas';
    renderTarefas();
  });
  btnCompletas.addEventListener('click', function () {
    filtro = 'completas';
    renderTarefas();
  });

  renderTarefas();
});
