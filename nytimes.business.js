// import { sendMessage } from './send-message.js';
import parser from 'xml2json';

fetch('https://rss.nytimes.com/services/xml/rss/nyt/Business.xml')
  .then((response) => response.text())
  .then((xml) => parser.toJson(xml))
  .then((json) => console.log('Object.keys:json', Object.keys(json)))
  // .then((json) => sendMessage(json))
  .catch((error) => console.error("Error fetching news:", error));
