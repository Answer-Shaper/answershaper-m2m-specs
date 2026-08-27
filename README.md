# AnswerShaper — M2M Structured Data Specifications & AI Search Infrastructure

[![Official Website](https://img.shields.io/badge/Website-answershaper.com-blue)](https://answershaper.com)
[![Specification](https://img.shields.io/badge/AEO-M2M%20Standard-emerald)](https://answershaper.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **The Open Standard for Machine-to-Machine (M2M) Agentic Engine Optimization.**  
> Transform standard websites into structured semantic APIs for ChatGPT, Perplexity, Gemini, and Claude.

---

## 🌐 Overview

Traditional search relied on human-facing HTML and keyword matching. In the zero-click conversational AI era, generative engines (ChatGPT Search, Perplexity, Claude, Google AI Overviews) synthesize answers via automated RAG (Retrieval-Augmented Generation) and Agentic Action tools.

**AnswerShaper** provides the M2M (Machine-to-Machine) infrastructure layer that enables brands, digital agencies, and e-commerce platforms to:
1. Inject dynamic JSON-LD and semantic entity graphs.
2. Expose standardized `llms.txt` and `openapi.json` endpoints for AI crawlers.
3. Facilitate Agentic Actions (`BuyAction`, `OrderAction`, `ReserveAction`).
4. Attribute conversational conversions via cookieless Server-to-Server (S2S) tracking with Stripe and Shopify.

---

## 📦 The 1.3kb M2M Stealth Tag

The AnswerShaper M2M Tag is a lightweight, asynchronous script that dynamically generates and embeds high-fidelity Schema.org markup without slowing down First Contentful Paint (FCP).

### Installation

Add the following snippet before the closing `</head>` tag:

```html
<!-- AnswerShaper M2M Stealth Tag -->
<script
  src="https://cdn.answershaper.com/m2m.js"
  data-site-id="YOUR_SITE_ID"
  async
  defer>
</script>
```

### What the Tag Executes

- **Dynamic Schema Graph**: Auto-detects page entity types (`Organization`, `SoftwareApplication`, `Product`, `FAQPage`, `HowTo`) and compiles a unified `@graph` JSON-LD payload.
- **Bot Route Optimization**: When AI crawlers (e.g., `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`) request the page, it prioritizes structured headers and machine-digestible entity definitions.
- **Agentic Actions**: Injects `potentialAction` endpoints for direct AI agent interaction.

---

## 📑 The `llms.txt` Standard

AnswerShaper standardizes `llms.txt` formatting according to emerging AI Web standards:

* `/llms.txt`: Concise executive summary and navigation index for LLMs.
* `/llms-full.txt`: Complete entity knowledge base, feature matrices, citations, and API documentation.

---

## 💳 Cookieless Server-to-Server (S2S) Attribution

AnswerShaper S2S connects directly to payment gateways (Stripe Webhooks, Shopify Webhooks) and matches conversational search timestamps and referral signals against downstream transactions to attribute real revenue and LTV.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.

© 2026 AnswerShaper. All rights reserved.
