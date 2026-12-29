// From PNCP to Telegram API

import { sendMessage } from './send-message.js';

const wait = (n) => new Promise((r) => setTimeout(r, n))
const getDate = (interval = 0) => (new Date(new Date() - interval)).toISOString().split('T')[0].replaceAll('-', '')

const dataFinal = getDate()
const dataInicial = getDate(1000*60*60*24*3)

let arr = []

fetch(`https://pncp.gov.br/api/consulta/v1/contratacoes/publicacao?dataInicial=${dataInicial}&dataFinal=${dataFinal}&codigoModalidadeContratacao=6&pagina=1&tamanhoPagina=50`)
  .then((response) => response.json())
  .then(({ data }) => arr = data)
  .then((data) => `${arr[0].unidadeOrgao.nomeUnidade}\n\n\n${arr[0].objetoCompra}\n\n\nR\$ ${+arr[0].valorTotalEstimado}`)
  .then((message) => sendMessage(message))
  .then(() => wait(1000))
  .then((data) => `${arr[1].unidadeOrgao.nomeUnidade}\n\n\n${arr[1].objetoCompra}\n\n\nR\$ ${+arr[1].valorTotalEstimado}`)
  .then((message) => sendMessage(message))
  .then(() => wait(1000))
  .then((data) => `${arr[2].unidadeOrgao.nomeUnidade}\n\n\n${arr[2].objetoCompra}\n\n\nR\$ ${+arr[2].valorTotalEstimado}`)
  .then((message) => sendMessage(message))
  .then(() => wait(1000))
  .catch((error) => console.error("Error fetching news:", error));
