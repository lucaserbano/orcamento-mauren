/* Regras de preço da proposta. Fonte única dos valores.
   No navegador fica em window.Pacote; no Node, em module.exports (testes). */
(function (root) {
  'use strict';

  var WA_NUMERO = '5541999837301';
  var MSG_GERAL = 'Olá, Lucas! Vi a proposta de posicionamento de marca e identidade visual e gostaria de conversar.';

  var PACOTES = [
    { id: 'marca', curto: 'Marca e identidade visual', nome: 'Gestão de Marca (branding) e Identidade Visual', valor: 3660 },
    { id: 'foto', curto: 'Ensaio fotográfico', nome: 'Ensaio fotográfico', valor: 650 },
    { id: 'site', curto: 'Website', nome: 'Criação de website', valor: 1050 }
  ];

  function formatar(valor) {
    return 'R$ ' + String(Math.round(valor)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function calcular(ids) {
    var marcados = PACOTES.filter(function (p) { return ids.indexOf(p.id) !== -1; });
    return {
      marcados: marcados,
      total: marcados.reduce(function (soma, p) { return soma + p.valor; }, 0),
      vazio: marcados.length === 0
    };
  }

  function mensagem(ids) {
    var r = calcular(ids);
    if (r.vazio) return MSG_GERAL;
    var linhas = [
      'Olá, Lucas! Vi a proposta de posicionamento de marca e identidade visual.',
      'Quero contratar:'
    ];
    r.marcados.forEach(function (p) { linhas.push('• ' + p.nome + ' (' + formatar(p.valor) + ')'); });
    linhas.push('Total: ' + formatar(r.total));
    return linhas.join('\n');
  }

  function linkWhatsApp(texto) {
    return 'https://wa.me/' + WA_NUMERO + '?text=' + encodeURIComponent(texto);
  }

  var api = {
    WA_NUMERO: WA_NUMERO,
    MSG_GERAL: MSG_GERAL,
    PACOTES: PACOTES,
    formatar: formatar,
    calcular: calcular,
    mensagem: mensagem,
    linkWhatsApp: linkWhatsApp
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Pacote = api;
})(this);
