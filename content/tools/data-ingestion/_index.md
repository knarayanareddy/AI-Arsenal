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

- [DocNano](./docnano.md)
- [DocVortex](./docvortex.md)
- [Extruct](./extruct.md)
- [OCR Arena](./ocr-arena.md)
- [OCRd](./ocrd.md)
- [Extend OfficeKit](./officekit.md)
- [OpenDataLoader PDF Accessure](./opendataloader-accessure.md)
- [TRAWL](./trawl.md)
- [VISTLabel](./vistlabel.md)
- [Webxtract](./webxtract.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Agent Browser Shield](./agent-browser-shield.md) — Secure AI web browsing by cleaning content and masking PII during agent runs
- [Agent Reach](./agent-reach.md) — Open-source CLI that gives an agent read and search access to Twitter, Reddit, YouTube, Bilibili, Xiaohongshu and GitHub without paid APIs or per-site
- [Airbyte](./airbyte.md) — Open-source ELT platform with a 700+ connector catalogue for moving data from APIs, databases, files and warehouses into destinations
- [Hugging Face AI Sheets](./aisheets.md) — Spreadsheet-style web app for building, enriching and transforming datasets with LLM columns, deployable from Docker or pnpm against Hub or local models
- [Apify](./apify.md) — Web scraping and automation platform with ready-made Actors, datasets, proxies and an MCP server
- [Argilla](./argilla.md) — Human feedback and dataset curation UI in maintenance mode, with script-defined annotation and evaluation workflows
- [Brave Search API](./brave-search-api.md) — Independent web search API with an LLM Context endpoint and no dependency on Google or Bing
- [Bright Data](./bright-data.md) — Web data platform with scraping APIs, proxy networks, ready datasets, and a 30-tool remote MCP server
- [Browserbase](./browserbase.md) — Stagehand browser SDK with observe, act and extract primitives plus CUA models, MIT licensed and multi-language
- [Browserless](./browserless.md) — Cloud and self-hosted browser infrastructure with REST scraping, BrowserQL, and Puppeteer/Playwright WebSocket endpoints
- [Cloudflare AI Search](./cloudflare-ai-search.md) — Managed search and retrieval service that ingests websites and D1 data for AI agents and apps
- [Crawl4AI](./crawl4ai-tool.md) — Open-source crawler that returns LLM-ready Markdown from any page, with a paid cloud tier behind the same API
- [dlt](./dlt.md) — Python ELT library that turns APIs, files and databases into declarative pipelines with schema inference
- [DocETL](./docetl.md) — Declarative map-reduce framework where each pipeline step is a natural-language operation with a typed output schema
- [DocNano](./docnano.md) — Apache-2.0 local document workbench, CLI, and MCP server that parses PDFs, images, and Office files on CPU with OCRia-nano
- [DocVortex](./docvortex.md) — MIT-licensed Python and Rust engine that parses 21 document formats and exports Markdown, HTML, LaTeX, DOCX, EPUB, PDF, or JSON
- [Elasticsearch](./elasticsearch.md) — Distributed search and analytics engine with a vector database, full-text search and near-real-time indexing
- [Exa](./exa.md) — Hosted MCP server exposing Exa web search and page fetch as two default tools for any MCP client
- [Extend](./extend-ai.md) — Document AI API for parsing, extracting and classifying PDFs and other business documents
- [Extruct](./extruct.md) — Open-weight document extraction models that locate answer spans, then draft typed fields in parallel with lower compute
- [FAISS](./faiss.md) — C++ similarity search and clustering library for dense vectors with full Python and numpy wrappers and GPU implementations of key indexes
- [FiftyOne](./fiftyone.md) — Open-source toolkit for curating, visualizing, and evaluating image, video, and multimodal datasets
- [Firecrawl](./firecrawl-tool.md) — Web data API and open-source scraper returning clean markdown, structured JSON, screenshots, and interaction actions for agent use
- [Gitingest](./gitingest.md) — Turns a Git repository into a prompt-friendly text digest with file tree, size and token count
- [Great Expectations (GX Core)](./great-expectations.md) — Data quality library where Expectations are unit tests for datasets, runnable in a pipeline or in CI
- [Hyperbrowser](./hyperbrowser.md) — Cloud browsers and sandboxes for AI agents, with sessions, a Web API, managed agents, and credit-based pricing
- [Jina AI Reader](./jina-reader.md) — URL-to-Markdown reader endpoint at r.jina.ai, with per-request controls for extraction, caching, proxies and PDF pagination
- [Label Studio](./label-studio.md) — Apache-2.0 multi-modal annotation platform: configurable templates for text, image, audio, video and time series, plus ML-backend pre-labelling
- [Linkup](./linkup.md) — Web search API for AI with a Rewind index for searching and fetching pages as they were in the past
- [MarkItDown](./markitdown.md) — Microsoft's utility for converting Office files, PDFs, images, and audio into LLM-friendly Markdown
- [Marqo](./marqo.md) — Deprecated open-source ecommerce search engine; the product now lives at marqo.ai
- [MCP Console](./mcp-console.md) — Sandboxed MCP workbench that gives agents persistent R, Python and SQL sessions for data analysis
- [Meilisearch](./meilisearch.md) — Lightning-fast open-source search engine with built-in hybrid keyword+vector search and typo tolerance
- [Meltano](./meltano.md) — Open-source ELT engine built on Singer taps and targets, with declarative YAML pipelines and 600+ connectors
- [MinerU](./mineru.md) — OpenDataLab's high-fidelity PDF-to-Markdown/JSON extraction tool built on layout, formula, and table recognition models
- [Mixedbread](./mixedbread.md) — Managed retrieval stack that indexes files and serves evidence to agents through search, grep, and reranking tools
- [Nimble](./nimbleway.md) — Web search and extraction API that returns live web data and parsed content for AI agents
- [Nomic Atlas](./nomic-atlas.md) — Python client for a hosted platform that maps, labels and searches embeddings interactively in a browser
- [OCR Arena](./ocr-arena.md) — Free browser and MCP harness for comparing OCR and document-parsing models on your own documents with an LLM judge
- [OCRd](./ocrd.md) — Self-hosted MIT document parsing service for French and Arabic PDFs, scans, and Word files, with a REST API, web UI, and MCP
- [Octen](./octen.md) — AI search API offering web, image and video search with optional full-content extraction
- [Extend OfficeKit](./officekit.md) — Open-source Rust parsers, React viewers, and editors for Word, Excel, and PowerPoint, plus a paid agent editing SDK
- [olmOCR](./olmocr.md) — Open toolkit from AI2 that linearizes PDFs into clean text for LLM datasets and RAG ingestion
- [OpenDataLoader PDF Accessure](./opendataloader-accessure.md) — Open-source Java CLI that auto-tags untagged PDFs into Tagged PDF or formatted HTML; enterprise adds PDF/UA validation
- [OpenSearch](./opensearch.md) — Apache-2.0 search and analytics engine with k-NN vector search, hybrid queries, and Linux Foundation governance
- [Oxylabs](./oxylabs.md) — Proxy network and Web API that adds live search, page scraping, rendering, and unblocking for AI applications
- [Parallel](./parallel.md) — Web search API and MCP server built for AI agents with agentic search controls
- [Pinecone](./pinecone.md) — A managed vector database for production semantic search applications
- [Playwright](./playwright.md) — Microsoft's browser automation framework — one API over Chromium, Firefox and WebKit, with auto-waiting, trace replay and storage-state reuse
- [Prodigy](./prodigy.md) — Scriptable annotation tool for NLP, data labeling, and model-in-the-loop workflows
- [Puppeteer](./puppeteer.md) — Node.js browser automation library for Chrome, Chromium and Firefox workflows
- [RAGatouille](./ragatouille.md) — Library that makes ColBERT late-interaction retrieval usable in any RAG pipeline in a few lines
- [Reducto](./reducto.md) — Document ingestion API that parses complex PDFs (tables, figures, multi-column) into clean, structured, chunk-ready output for RAG pipelines
- [Scale AI](./scale-ai.md) — Managed annotation and RLHF workforce plus a data engine covering generation, red teaming and model evaluation, sold as enterprise projects
- [ScrapeGraphAI](./scrapegraphai.md) — LLM-driven web scraping: describe the data you want in natural language and it builds the extraction pipeline, adapting to page structure vs selectors
- [Scrapfly](./scrapfly.md) — Scraping API suite with anti-bot bypass, cloud browsers, screenshots, extraction, and a free monthly credit tier
- [ScrapingBee](./scrapingbee.md) — Hosted scraping API with proxy rotation and headless-browser rendering billed by API credits
- [Screenpipe](./screenpipe.md) — Local daemon recording screen OCR and audio transcripts into a queryable store for agents
- [SearXNG](./searxng.md) — Self-hosted privacy metasearch engine that queries up to 262 search services and exposes a JSON search API
- [Serper](./serper.md) — Fast Google SERP API returning search, news, maps, images and shopping results for agents
- [Spider](./spider.md) — Low-cost crawling and search API for LLMs with scrape, crawl, links, transform, and deep-research endpoints
- [Steel](./steel.md) — Open-source browser API for AI agents with cloud sessions, stealth, proxies, and an Apache-2.0 self-hosted core
- [Tabstack](./tabstack.md) — Empower AI systems to autonomously browse, search, and interact with the web via API
- [Taste Lab](./taste-lab.md) — Claude Code skill that reverse-engineers any website's design DNA and trade-offs for AI agent consumption
- [Tavily](./tavily.md) — Search API purpose-built for LLMs and agents — returns ranked, cleaned, LLM-ready results (and optional extracted content) from a single query call
- [Trafilatura](./trafilatura.md) — Python library for fast, accurate extraction of main text and metadata from web pages — the standard for LLM corpus building
- [TRAWL](./trawl.md) — Self-hosted web scraping engine for apps and agents, with challenge handling, MCP tools, a TypeScript SDK, and Docker deployment
- [turbovec](./turbovec.md) — In-process vector index that searches 2- or 4-bit TurboQuant codes directly, at a fraction of float32 memory
- [Typesense](./typesense.md) — Open-source, typo-tolerant search engine — an Algolia alternative with vector and hybrid search built in
- [Valyu](./valyu.md) — Search and research APIs that return cited passages from the web, papers, filings, and clinical sources
- [Vespa](./vespa.md) — Open-source search and ranking platform combining vector, lexical, and structured search with on-node ML inference
- [VISTLabel](./vistlabel.md) — MIT-licensed local video instance segmentation, tracking, and labeling tool with SAM prompts, review queue, and YOLO or COCO export
- [Webxtract](./webxtract.md) — 99 KB MIT-licensed JavaScript model that extracts article title, authors, date, and body text or Markdown from raw HTML on CPU
- [Xquik](./xquik.md) — Hosted REST API, MCP server and SDKs for searching X posts, replies, profiles and followers, billed per result with webhooks for account monitors
- [Zyte](./zyte.md) — Scraping API with anti-ban HTTP, headless browsers, automatic extraction, and Scrapy tooling
