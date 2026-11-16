// fetch('pessoas.json')
//   .then(resposta => resposta.json())
//   .then(json     => carregaElementosNaPagina(json));

axios('pessoas.json')
  .then( resposta => carregaElementosNaPagina(resposta.data));

function carregaElementosNaPagina(json) {
  const table = document.createElement('table');

  const thead = document.createElement('thead');
  const trCabecalho = document.createElement('tr');
  for (let titulo of ['Nome', 'Idade', 'Salário']) {
    const th = document.createElement('th');
    th.innerHTML = titulo;
    trCabecalho.appendChild(th);
  }
  thead.appendChild(trCabecalho);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');

  for(let pessoa of json) {
    const tr = document.createElement('tr');

    let td1 = document.createElement('td');
    td1.innerHTML = pessoa.nome;
    tr.appendChild(td1);

    let td2 = document.createElement('td');
    td2.innerHTML = pessoa.idade;
    tr.appendChild(td2);

    let td3 = document.createElement('td');
    td3.innerHTML = Number(pessoa.salario).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    tr.appendChild(td3);

    tbody.appendChild(tr);
  }

  table.appendChild(tbody);

  const resultado = document.querySelector('.resultado');

  resultado.appendChild(table);
}
