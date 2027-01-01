# https://build.nvidia.com/nvidia/nemotron-3.5-super-vl-120b-a12b
# python -m pip install openai

from openai import OpenAI
from pydantic import BaseModel
import datetime
import os

client = OpenAI(
  base_url = "https://integrate.api.nvidia.com/v1",
  api_key = os.getenv("NVIDIA_API_KEY"),
)

class VersiculoTexto(BaseModel):
  verso: str
  texto_completo: str
  referencias: list[str]

class VersiculosLista(BaseModel):
  versos: list[VersiculoTexto]

today=str(datetime.date.today())
content = f'Hoje é dia {today}. Não existe um único “versículo do dia” válido para todo mundo. Procure versículos em aplicativos, como: YouVersion, Bible.com, Bíblia Online, lecionário católico, devocionais evangélicos. Selecione os versículos do dia de hoje. Encontre muitos. Encontre varios. Encontre todos.'

response = client.responses.parse(
  model="nvidia/nemotron-3.5-super-vl-120b-a12b",
  input=[ { "role": "user", "content": content }, ],
  text_format=VersiculosLista,
)

# print("\n".join(str(x.verso) for x in response.output_parsed.versos))

print(str(list(verso for verso in response.output_parsed.versos)))
