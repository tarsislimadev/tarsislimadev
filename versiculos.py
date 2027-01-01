# https://build.nvidia.com/nvidia/nemotron-3.5-super-vl-120b-a12b
# python -m pip install openai

from openai import OpenAI
from pydantic import BaseModel
import os

apikey =  os.getenv("NVIDIA_APIKEY")

client = OpenAI(
  base_url = "https://integrate.api.nvidia.com/v1",
  api_key = api_key,
)

class CalendarEvent(BaseModel):
  name: str
  date: str
  participants: list[str]

response = client.responses.parse(
  model="nvidia/nemotron-3.5-super-vl-120b-a12b",
  input=[
      {
        "role": "user",
        "content": "Alice and Bob are going to a science fair on Friday.",
      },
    ],
  text_format=CalendarEvent,
)

print(response.output_parsed)
