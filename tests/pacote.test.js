const test = require('node:test');
const assert = require('node:assert/strict');
const P = require('../assets/js/pacote.js');

const TODOS = ['marca', 'foto', 'site'];

test('formatar usa R$ e ponto de milhar', () => {
  assert.equal(P.formatar(5360), 'R$ 5.360');
  assert.equal(P.formatar(650), 'R$ 650');
  assert.equal(P.formatar(0), 'R$ 0');
});

test('valores dos pacotes', () => {
  assert.deepEqual(P.PACOTES.map((p) => [p.id, p.valor]), [['marca', 3660], ['foto', 650], ['site', 1050]]);
});

test('nenhum pacote selecionado: total zero', () => {
  const r = P.calcular([]);
  assert.equal(r.total, 0);
  assert.equal(r.vazio, true);
  assert.equal(r.marcados.length, 0);
});

test('só marca', () => {
  const r = P.calcular(['marca']);
  assert.equal(r.total, 3660);
  assert.equal(r.vazio, false);
});

test('marca + foto', () => {
  assert.equal(P.calcular(['marca', 'foto']).total, 4310);
});

test('todos os pacotes somam sem desconto', () => {
  assert.equal(P.calcular(TODOS).total, 5360);
});

test('ids repetidos e desconhecidos são ignorados', () => {
  const r = P.calcular(['site', 'site', 'xyz']);
  assert.equal(r.total, 1050);
  assert.equal(r.marcados.length, 1);
});

test('mensagem sem pacotes é a mensagem geral', () => {
  assert.equal(P.mensagem([]), P.MSG_GERAL);
});

test('mensagem lista os pacotes na ordem do site', () => {
  const m = P.mensagem(['site', 'marca']).split('\n');
  assert.match(m[0], /^Olá, Lucas! Vi a proposta de posicionamento de marca e identidade visual\./);
  assert.equal(m[1], 'Quero contratar:');
  assert.equal(m[2], '• Gestão de Marca (branding) e Identidade Visual (R$ 3.660)');
  assert.equal(m[3], '• Criação de website (R$ 1.050)');
  assert.equal(m[4], 'Total: R$ 4.710');
  assert.equal(m.length, 5);
});

test('link do WhatsApp preserva acentos, bullets e quebras de linha', () => {
  const texto = P.mensagem(TODOS);
  const link = P.linkWhatsApp(texto);
  assert.ok(link.startsWith('https://wa.me/5541999837301?text='));
  assert.equal(decodeURIComponent(link.split('?text=')[1]), texto);
});
