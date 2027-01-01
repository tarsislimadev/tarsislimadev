# https://build.nvidia.com/nvidia/nemotron-3.5-super-vl-120b-a12b
# python -m pip install openai

from openai import OpenAI
from pydantic import BaseModel
import os

client = OpenAI(
  base_url = "https://integrate.api.nvidia.com/v1",
  api_key = os.getenv("NVIDIA_API_KEY"),
)

class VersiculoTexto(BaseModel):
  verso: str
  texto_completo: str
  referencias: list[str]

response = client.responses.parse(
  model="nvidia/nemotron-3.5-super-vl-120b-a12b",
  input=[
      {
        "role": "user",
        "content": "Qual são os versículos do dia?",
      },
    ],
  text_format=VersiculoTexto,
)

print(response.output_parsed)
