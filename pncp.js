import { sendMessage } from './send-message.js';

const data = {}
const wait = (n) => new Promise((r) => setTimeout(r, n))
const getDate = (interval = 0) => (new Date(new Date() - interval)).toISOString().split('T')[0].replaceAll('-', '')
const dataFinal = getDate()
const dataInicial = getDate(1000*60*60*24*3)

fetch(`https://pncp.gov.br/api/consulta/v1/contratacoes/publicacao?dataInicial=${dataInicial}&dataFinal=${dataFinal}&codigoModalidadeContratacao=6&pagina=1&tamanhoPagina=50`)
  .then((response) => response.json())
  .then(({ data }) =>  data.data = data)
  .then(console.log)
