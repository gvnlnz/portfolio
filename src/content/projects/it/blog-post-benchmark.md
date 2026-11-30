---
locale: it
key: blog-post-benchmark
file: blog-post-benchmark.py
folder: ai
tech: Python
year: "2026"
order: 1
stars: 6
repo: https://github.com/gvnlnz/blog-post-benchmark
title: "Benchmark LLM per blog post in italiano"
tags: ["Python", "Ollama", "OpenRouter", "LanguageTool", "LLM"]
---

Benchmark in Python su API compatibile OpenAI che confronta modelli locali (Ollama: gemma3:4b, qwen2.5:7b) e cloud (Claude Opus 4.8, Gemini 3.1 Pro via OpenRouter) sulla pipeline scrittura → riparazione JSON → traduzione → correzione. Valutazione con metriche deterministiche (errori grammaticali LanguageTool, leggibilità Gulpease, ripetizione di 3-grammi, validità dello schema) e un LLM-as-judge indipendente. Il modello locale 4B raggiunge il 95% di output validi e 1,50 errori grammaticali ogni 100 parole (contro 0,99 di Opus) usando 4,3 GB di RAM.
