# OGE AI — independent website starter

An original, small AI-chat website built with Python, Flask, HTML, CSS, and JavaScript.
It is an independent project and is not affiliated with OpenAI. The interface and copy
in this starter are newly authored; no claim is made that every underlying library or
API is exclusive or original.

## Run locally

1. Install Python 3.10 or newer.
2. Create and activate a virtual environment:
   - macOS/Linux: `python -m venv .venv && source .venv/bin/activate`
   - Windows: `py -m venv .venv && .venv\\Scripts\\activate`
3. Install packages: `pip install -r requirements.txt`
4. Copy `.env.example` to `.env` and add your API key and a long random Flask secret.
5. Start: `python app.py`
6. Visit `http://127.0.0.1:5000`.

## Deploy

Deploy the project to a Python host that supports Flask (for example, Render, Railway,
or a VPS). Configure `OPENAI_API_KEY`, `OPENAI_MODEL`, and `FLASK_SECRET_KEY` as
server-side environment variables. A typical production start command is:

`gunicorn app:app`

Then connect a domain you own through your hosting provider's domain settings and
complete its DNS/HTTPS instructions.

## Important production work

This is a starter, not a fully audited production service. Before public launch, add
authentication, rate limiting, abuse monitoring, persistent database storage, CSRF
protection for state-changing endpoints, privacy disclosures, terms, logging controls,
and billing/usage limits. Do not commit `.env` or expose API keys in browser code.
The browser never receives the API key.

The default model is `gpt-4.1-mini`; change `OPENAI_MODEL` to a model available to
your API account. API usage may incur charges.


## One-click style setup on Render

This repository includes `render.yaml` for Render Blueprint deployment.
1. Upload this project to a GitHub repository.
2. In Render, choose **New → Blueprint**, then connect that repository.
3. Render reads `render.yaml`; provide `OPENAI_API_KEY` when prompted.
4. Deploy. Render assigns a public `onrender.com` address after a successful build.
5. The free web service may sleep after inactivity and can take around a minute to wake.
