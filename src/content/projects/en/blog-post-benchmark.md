---
locale: en
key: blog-post-benchmark
file: blog-post-benchmark.py
folder: ai
tech: Python
year: "2026"
order: 1
stars: 6
repo: https://github.com/gvnlnz/blog-post-benchmark
title: "LLM benchmark for Italian blog posts"
tags: ["Python", "Ollama", "OpenRouter", "LanguageTool", "LLM"]
---

A Python benchmark harness on an OpenAI-compatible API comparing local models (Ollama: gemma3:4b, qwen2.5:7b) and cloud models (Claude Opus 4.8, Gemini 3.1 Pro via OpenRouter) on a write → JSON repair → translate → proofread pipeline. Evaluated with deterministic metrics (LanguageTool grammar errors, Gulpease readability, 3-gram repetition, schema validity) plus an independent LLM-as-judge. The 4B local model reached 95% valid outputs and 1.50 grammar errors per 100 words (vs 0.99 for Opus) using 4.3 GB of RAM.
