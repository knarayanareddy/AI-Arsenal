---
title: "Data Ingestion Tools"
section: "tools/data-ingestion"
auto_generated: false
---

# Data Ingestion Tools

## What belongs here

Loaders, scrapers, parsers, chunkers, embedding/annotation pipelines, and vector search tools that bring external data into an AI system.

## What does NOT belong here

Model providers and fine-tuning belong in Model Layer; agent memory belongs in Orchestration.

## Decision guidance

Before picking a tool in this phase, consider:

- See [Architecture Decision Trees](../../architectures/_index.md) for cross-cutting guidance.
- Key question to ask: Does this tool primarily get data INTO the system, in a form the model layer can use?

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Data Ingestion in This Phase

### Recently Added

- [Apify](./apify.md)
- [Brave Search API](./brave-search-api.md)
- [Cloudflare AI Search](./cloudflare-ai-search.md)
- [Extend](./extend-ai.md)
- [Linkup](./linkup.md)
- [MCP Console](./mcp-console.md)
- [Nimble](./nimbleway.md)
- [Octen](./octen.md)
- [Parallel](./parallel.md)
- [Serper](./serper.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Agent Browser Shield](./agent-browser-shield.md) — Secure AI web browsing by cleaning content and masking PII during agent runs
- [Agent Reach](./agent-reach.md) — Open-source CLI that gives an agent read and search access to Twitter, Reddit, YouTube, Bilibili, Xiaohongshu and GitHub without paid APIs or per-site
- [Airbyte](./airbyte.md) — Open-source ELT platform with a 600+ connector catalogue for moving data from APIs, databases, files and warehouses into destinations
- [Hugging Face AI Sheets](./aisheets.md) — Spreadsheet-style web app for building, enriching and transforming datasets with LLM columns, deployable from Docker or pnpm against Hub or local models
- [Apify](./apify.md) — Web scraping and automation platform with ready-made Actors, datasets, proxies and an MCP server
- [Argilla](./argilla.md) — Human feedback and dataset curation UI in maintenance mode, with script-defined annotation and evaluation workflows
- [Brave Search API](./brave-search-api.md) — Independent web search API with an LLM Context endpoint and no dependency on Google or Bing
- [Browserbase](./browserbase.md) — Stagehand browser SDK with observe, act and extract primitives plus CUA models, MIT licensed and multi-language
- [Cloudflare AI Search](./cloudflare-ai-search.md) — Managed search and retrieval service that ingests websites and D1 data for AI agents and apps
- [Crawl4AI](./crawl4ai-tool.md) — Open-source crawler that returns LLM-ready Markdown from any page, with a paid cloud tier behind the same API
- [dlt](./dlt.md) — Python ELT library that turns APIs, files and databases into declarative pipelines with schema inference
- [DocETL](./docetl.md) — Declarative map-reduce framework where each pipeline step is a natural-language operation with a typed output schema
- [Elasticsearch](./elasticsearch.md) — Distributed search and analytics engine with a vector database, full-text search and near-real-time indexing
- [Exa](./exa.md) — Hosted MCP server exposing Exa web search and page fetch as two default tools for any MCP client
- [Extend](./extend-ai.md) — Document AI API for parsing, extracting and classifying PDFs and other business documents
- [FAISS](./faiss.md) — C++ similarity search and clustering library for dense vectors with full Python and numpy wrappers and GPU implementations of key indexes
- [Firecrawl](./firecrawl-tool.md) — Web data API and open-source scraper returning clean markdown, structured JSON, screenshots, and interaction actions for agent use
- [Gitingest](./gitingest.md) — Turns a Git repository into a prompt-friendly text digest with file tree, size and token count
- [Great Expectations (GX Core)](./great-expectations.md) — Data quality library where Expectations are unit tests for datasets, runnable in a pipeline or in CI
- [Jina AI Reader](./jina-reader.md) — URL-to-Markdown reader endpoint at r.jina.ai, with per-request controls for extraction, caching, proxies and PDF pagination
- [Label Studio](./label-studio.md) — Apache-2.0 multi-modal annotation platform: configurable templates for text, image, audio, video and time series, plus ML-backend pre-labelling
- [Linkup](./linkup.md) — Web search API for AI with a Rewind index for searching and fetching pages as they were in the past
- [MarkItDown](./markitdown.md) — Microsoft's utility for converting Office files, PDFs, images, and audio into LLM-friendly Markdown
- [Marqo](./marqo.md) — Deprecated open-source ecommerce search engine; the product now lives at marqo.ai
- [MCP Console](./mcp-console.md) — Sandboxed MCP workbench that gives agents persistent R, Python and SQL sessions for data analysis
- [Meilisearch](./meilisearch.md) — Lightning-fast open-source search engine with built-in hybrid keyword+vector search and typo tolerance
- [MinerU](./mineru.md) — OpenDataLab's high-fidelity PDF-to-Markdown/JSON extraction tool built on layout, formula, and table recognition models
- [Nimble](./nimbleway.md) — Web search and extraction API that returns live web data and parsed content for AI agents
- [Nomic Atlas](./nomic-atlas.md) — Python client for a hosted platform that maps, labels and searches embeddings interactively in a browser
- [Octen](./octen.md) — AI search API offering web, image and video search with optional full-content extraction
- [olmOCR](./olmocr.md) — Open toolkit from AI2 that linearizes PDFs into clean text for LLM datasets and RAG ingestion
- [Parallel](./parallel.md) — Web search API and MCP server built for AI agents with agentic search controls
- [Pinecone](./pinecone.md) — A managed vector database for production semantic search applications
- [Playwright](./playwright.md) — Microsoft's browser automation framework — one API over Chromium, Firefox and WebKit, with auto-waiting, trace replay and storage-state reuse
- [Prodigy](./prodigy.md) — Scriptable annotation tool for NLP, data labeling, and model-in-the-loop workflows
- [Puppeteer](./puppeteer.md) — Node.js browser automation library for Chrome and Chromium workflows
- [RAGatouille](./ragatouille.md) — Library that makes ColBERT late-interaction retrieval usable in any RAG pipeline in a few lines
- [Reducto](./reducto.md) — Document ingestion API that parses complex PDFs (tables, figures, multi-column) into clean, structured, chunk-ready output for RAG pipelines
- [Scale AI](./scale-ai.md) — Managed annotation and RLHF workforce plus a data engine covering generation, red teaming and model evaluation, sold as enterprise projects
- [ScrapeGraphAI](./scrapegraphai.md) — LLM-driven web scraping: describe the data you want in natural language and it builds the extraction pipeline, adapting to page structure vs selectors
- [Screenpipe](./screenpipe.md) — Local daemon recording screen OCR and audio transcripts into a queryable store for agents
- [Serper](./serper.md) — Fast Google SERP API returning search, news, maps, images and shopping results for agents
- [Tabstack](./tabstack.md) — Empower AI systems to autonomously browse, search, and interact with the web via API
- [Taste Lab](./taste-lab.md) — Extracts and analyzes the design DNA of any website for AI agent consumption
- [Tavily](./tavily.md) — Search API purpose-built for LLMs and agents — returns ranked, cleaned, LLM-ready results (and optional extracted content) from a single query call
- [Trafilatura](./trafilatura.md) — Python library for fast, accurate extraction of main text and metadata from web pages — the standard for LLM corpus building
- [turbovec](./turbovec.md) — In-process vector index that searches 2- or 4-bit TurboQuant codes directly, at a fraction of float32 memory
- [Typesense](./typesense.md) — Open-source, typo-tolerant search engine — an Algolia alternative with vector and hybrid search built in
- [Vespa](./vespa.md) — Open-source search and ranking platform combining vector, lexical, and structured search with on-node ML inference
- [Xquik](./xquik.md) — Hosted REST API, MCP server and SDKs for searching X posts, replies, profiles and followers, billed per result with webhooks for account monitors
