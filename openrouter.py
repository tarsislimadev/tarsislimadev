import os
from openai import OpenAI

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY"),
)

response = client.chat.completions.create(
    model="openrouter/free",
    messages=[{"role": "user", "content": "Give me a quick regex for Brazilian CPFs."}]
)

print(response.model) # Shows which free model actually answered
print(response.choices[0].message.content)
