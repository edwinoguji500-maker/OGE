import os
from flask import Flask, render_template, request, jsonify, session
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)
app.secret_key = os.getenv("FLASK_SECRET_KEY", "change-this-before-deploying")

MODEL = os.getenv("OPENAI_MODEL", "gpt-4.1-mini")
SYSTEM_PROMPT = """
You are OGE, an original, helpful AI assistant for this website.
Be clear, accurate, respectful, and honest about uncertainty.
Do not claim to be ChatGPT or an OpenAI product. Follow applicable safety rules.
"""

@app.get("/")
def home():
    return render_template("index.html")

@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = (data.get("message") or "").strip()
    if not message:
        return jsonify(error="Please enter a message."), 400
    if len(message) > 12000:
        return jsonify(error="Message is too long."), 413

    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        return jsonify(error="The site owner must configure OPENAI_API_KEY on the server."), 503

    try:
        client = OpenAI(api_key=api_key)
        history = session.get("history", [])
        history = history[-16:]
        input_items = history + [{"role": "user", "content": message}]
        response = client.responses.create(
            model=MODEL,
            instructions=SYSTEM_PROMPT,
            input=input_items
        )
        answer = response.output_text or "I couldn't produce a text response."
        session["history"] = (input_items + [{"role": "assistant", "content": answer}])[-18:]
        return jsonify(reply=answer)
    except Exception:
        app.logger.exception("AI request failed")
        return jsonify(error="The AI service could not complete that request. Check the server configuration."), 500

@app.post("/api/new-chat")
def new_chat():
    session.pop("history", None)
    return jsonify(ok=True)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "10000")), debug=False)
