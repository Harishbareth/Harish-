"""Sample articles seeded into MongoDB if collection is empty.
Images are public Unsplash links provided by design guidelines.
"""
from datetime import datetime, timezone, timedelta

# Curated free Unsplash images (no CDN keys required)
IMG = {
    "trending_1": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=80",
    "trending_2": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
    "trending_3": "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1600&q=80",
    "trending_4": "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1600&q=80",
    "trending_5": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=80",
    "ai_news_1": "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=80",
    "ai_news_2": "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1600&q=80",
    "ai_news_3": "https://images.unsplash.com/photo-1675557009285-6ba1f3a4d3fa?auto=format&fit=crop&w=1600&q=80",
    "ai_news_4": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    "ai_news_5": "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=1600&q=80",
    "ai_tools_1": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    "ai_tools_2": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1600&q=80",
    "ai_tools_3": "https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&w=1600&q=80",
    "ai_tools_4": "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=1600&q=80",
    "ai_tools_5": "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=1600&q=80",
}


def _iso(days_ago: int) -> str:
    return (datetime.now(timezone.utc) - timedelta(days=days_ago)).isoformat()


SAMPLE_ARTICLES = [
    # ---------------------- TRENDING ----------------------
    {
        "title": "Global Markets Rally as Inflation Cools to Two-Year Lows",
        "slug": "global-markets-rally-inflation-cools-two-year-lows",
        "excerpt": "Equity markets across the US, Europe, and Asia posted broad gains after fresh CPI data signaled a sustained cooldown in core inflation.",
        "content": (
            "Global equity markets opened the week on a confident note as new consumer-price data "
            "indicated that core inflation has slipped to its slowest pace in over two years. The S&P 500 "
            "rose 1.4% in early trading, the Stoxx Europe 600 added 1.1%, and Japan's Nikkei 225 reclaimed "
            "key technical levels last seen before the 2024 correction.\n\n"
            "Analysts at major banks argue the data finally clears the path for a measured easing cycle. "
            "While central banks have remained cautious, futures markets are now pricing in two rate cuts "
            "before year-end, up from a single cut just two weeks ago.\n\n"
            "For households, the deceleration brings overdue relief: rents, services, and food away-from-home "
            "all eased meaningfully. For investors, attention now shifts to corporate earnings, where margin "
            "resilience will decide whether the rally has legs.\n\n"
            "Strategists caution that geopolitical risk and oil-price volatility remain the largest tail risks. "
            "But for now, the macro backdrop is the friendliest it has been since 2021."
        ),
        "category": "trending",
        "tags": ["economy", "markets", "inflation", "central-banks"],
        "image_url": IMG["trending_1"],
        "author": "Helen Wright",
        "reading_time": 5,
        "featured": True,
        "trending": True,
        "created_at": _iso(0),
        "updated_at": _iso(0),
    },
    {
        "title": "Oil Slips Below $78 as OPEC+ Signals Higher Output",
        "slug": "oil-slips-below-78-opec-higher-output",
        "excerpt": "Brent crude fell more than 2% intraday after OPEC+ delegates suggested a faster unwinding of voluntary production cuts.",
        "content": (
            "Crude prices retreated sharply on Tuesday after sources within OPEC+ told reporters that the alliance "
            "is leaning toward accelerating the return of barrels held off the market since late 2023.\n\n"
            "The move would add up to 1.1 million barrels per day over the next three quarters, pressuring "
            "prices at a time when demand growth from China remains uneven. Traders also point to record US shale "
            "output as a structural counterweight.\n\n"
            "Energy equities tracked the move lower, while transportation and consumer-discretionary stocks caught "
            "a modest bid on the prospect of cheaper fuel."
        ),
        "category": "trending",
        "tags": ["oil", "energy", "commodities", "opec"],
        "image_url": IMG["trending_2"],
        "author": "Marcus Lee",
        "reading_time": 4,
        "trending": True,
        "created_at": _iso(1),
        "updated_at": _iso(1),
    },
    {
        "title": "Housing Market Shows First Signs of a Healthier Balance",
        "slug": "housing-market-first-signs-healthier-balance",
        "excerpt": "Inventory has expanded for six consecutive months while mortgage rates drift back toward 6%, easing affordability pressures.",
        "content": (
            "A long-awaited rebalancing is taking shape in the US housing market. New listings rose 8.3% "
            "year-over-year in the latest realtor data, while time-on-market lengthened for the first time "
            "in three quarters.\n\n"
            "Lower mortgage rates have brought hesitant buyers back without sparking another bidding-war cycle. "
            "Builders, meanwhile, are leaning into smaller, more affordable floor plans, a shift welcomed by "
            "first-time buyers."
        ),
        "category": "trending",
        "tags": ["housing", "real-estate", "mortgages"],
        "image_url": IMG["trending_3"],
        "author": "Priya Natarajan",
        "reading_time": 6,
        "trending": True,
        "created_at": _iso(2),
        "updated_at": _iso(2),
    },
    {
        "title": "Why The Semiconductor Cycle Just Turned Again",
        "slug": "why-the-semiconductor-cycle-just-turned-again",
        "excerpt": "Memory and edge AI demand are converging into the strongest book-to-bill ratio the industry has seen since 2018.",
        "content": (
            "After eighteen months of inventory normalization, the global semiconductor industry has flipped "
            "back into expansion. Foundries are reporting tightening capacity, and lead times on advanced "
            "packaging have stretched past nine months.\n\n"
            "What is different this cycle is the breadth. Memory makers benefit from AI training workloads; "
            "analog and power vendors benefit from EV and industrial electrification; and edge inference is "
            "finally pulling silicon into appliances, wearables, and cars."
        ),
        "category": "trending",
        "tags": ["semiconductors", "chips", "economy"],
        "image_url": IMG["trending_4"],
        "author": "Daniel Okafor",
        "reading_time": 7,
        "created_at": _iso(3),
        "updated_at": _iso(3),
    },
    {
        "title": "Central Banks Quietly Build Bigger Gold Reserves",
        "slug": "central-banks-quietly-build-bigger-gold-reserves",
        "excerpt": "Net official-sector gold purchases reached a fresh multi-decade high last quarter, led by emerging markets.",
        "content": (
            "Central banks remain a structural bid for gold. Latest World Gold Council figures show net "
            "official-sector purchases of 290 tonnes in the most recent quarter, the strongest reading "
            "since modern records began.\n\n"
            "The trend is not new, but its persistence is notable. Reserve managers cite diversification away "
            "from concentrated FX exposure and a desire for non-credit-risk assets in an era of higher fiscal "
            "deficits."
        ),
        "category": "trending",
        "tags": ["gold", "central-banks", "reserves"],
        "image_url": IMG["trending_5"],
        "author": "Helen Wright",
        "reading_time": 4,
        "created_at": _iso(5),
        "updated_at": _iso(5),
    },

    # ---------------------- AI NEWS ----------------------
    {
        "title": "OpenAI Unveils a New Reasoning Model With Tool-Use Built In",
        "slug": "openai-unveils-new-reasoning-model-tool-use-built-in",
        "excerpt": "The next-generation model emphasizes structured planning, function calling, and long-context retrieval out of the box.",
        "content": (
            "OpenAI announced a new flagship reasoning model that is purpose-built for agentic workflows. "
            "Native tool-use, multi-step planning, and a much larger working context aim squarely at "
            "production deployments rather than chat-only use cases.\n\n"
            "Early benchmarks suggest meaningful gains on coding, math, and document-grounded tasks. The model "
            "is rolling out via API first, with an enterprise tier focused on data residency and audit logging."
        ),
        "category": "ai-news",
        "tags": ["openai", "llm", "agents", "reasoning"],
        "image_url": IMG["ai_news_1"],
        "author": "Ana Petrov",
        "reading_time": 6,
        "featured": False,
        "trending": True,
        "created_at": _iso(0),
        "updated_at": _iso(0),
    },
    {
        "title": "Google DeepMind Pushes Multimodal Long-Context Past 2M Tokens",
        "slug": "google-deepmind-multimodal-long-context-past-2m-tokens",
        "excerpt": "A research preview shows reliable retrieval, summarization, and reasoning over books, codebases, and hour-long video.",
        "content": (
            "DeepMind researchers shared a preview of a long-context multimodal model capable of stable "
            "reasoning across more than two million tokens of mixed text, image, and video input.\n\n"
            "The team emphasized practical applications: ingesting entire codebases for refactor proposals, "
            "summarizing hours of meeting footage, or grounding answers in the full transcripts of academic "
            "conferences."
        ),
        "category": "ai-news",
        "tags": ["google", "deepmind", "multimodal", "long-context"],
        "image_url": IMG["ai_news_2"],
        "author": "Wei Zhang",
        "reading_time": 5,
        "trending": True,
        "created_at": _iso(1),
        "updated_at": _iso(1),
    },
    {
        "title": "Anthropic Publishes Updated Responsible Scaling Policy",
        "slug": "anthropic-updated-responsible-scaling-policy",
        "excerpt": "The revised framework introduces tighter capability thresholds and a clearer set of pre-deployment evaluations.",
        "content": (
            "Anthropic published a refreshed version of its Responsible Scaling Policy. The document codifies "
            "capability levels, the evaluation suite required at each level, and the operational controls that "
            "must be in place before a model is released to customers.\n\n"
            "The policy is voluntary, but it has become a reference point across the industry as governments "
            "draft AI risk-management standards."
        ),
        "category": "ai-news",
        "tags": ["anthropic", "safety", "policy"],
        "image_url": IMG["ai_news_3"],
        "author": "Marcus Lee",
        "reading_time": 4,
        "created_at": _iso(2),
        "updated_at": _iso(2),
    },
    {
        "title": "Open-Source LLMs Are Closing the Gap on Reasoning Benchmarks",
        "slug": "open-source-llms-closing-the-gap-reasoning-benchmarks",
        "excerpt": "Latest releases from Meta, Mistral, and Qwen are within striking distance of closed-source frontier models.",
        "content": (
            "The open-source AI ecosystem continues to compress the lead held by closed-source frontier models. "
            "Recent releases match or exceed prior-generation closed models on math, code, and multilingual "
            "reasoning while running on far cheaper hardware.\n\n"
            "For builders, the implication is direct: a much wider set of viable backbones, plus the option "
            "to host models in-house when data residency or unit-economics demand it."
        ),
        "category": "ai-news",
        "tags": ["open-source", "llm", "benchmarks", "meta", "mistral"],
        "image_url": IMG["ai_news_4"],
        "author": "Priya Natarajan",
        "reading_time": 6,
        "created_at": _iso(3),
        "updated_at": _iso(3),
    },
    {
        "title": "AI Agents Quietly Take Over Enterprise Helpdesks",
        "slug": "ai-agents-quietly-take-over-enterprise-helpdesks",
        "excerpt": "Adoption is moving faster than the marketing suggests, with measurable savings already showing up in earnings calls.",
        "content": (
            "Enterprise leaders are deploying AI agents into helpdesk and IT-support workflows at a pace that "
            "is finally translating into the income statement. CFOs from at least eleven Fortune 500 companies "
            "called out agent-driven productivity gains on their most recent earnings calls.\n\n"
            "The pattern is consistent: tickets resolved without human handoff have climbed from single-digit "
            "percentages to well over a third in a year, with quality scores holding or improving."
        ),
        "category": "ai-news",
        "tags": ["agents", "enterprise", "automation"],
        "image_url": IMG["ai_news_5"],
        "author": "Daniel Okafor",
        "reading_time": 5,
        "created_at": _iso(4),
        "updated_at": _iso(4),
    },

    # ---------------------- AI TOOLS ----------------------
    {
        "title": "A Practical Prompt Library for Product Managers",
        "slug": "practical-prompt-library-product-managers",
        "excerpt": "Twelve battle-tested prompts that compress hours of PRD writing, customer-interview synthesis, and roadmap shaping.",
        "content": (
            "This is a working prompt library you can copy directly into your favorite LLM. Each entry has "
            "a goal, an input shape, and an output shape. They are written to be model-agnostic.\n\n"
            "1) PRD draft. Given a one-line problem statement, return a structured PRD with goals, non-goals, "
            "risks, and a phased rollout plan.\n\n"
            "2) Customer-interview synthesis. Given 5-10 transcripts, return clusters of pains, jobs-to-be-done, "
            "and surprising verbatims.\n\n"
            "3) Roadmap pressure test. Given a quarter's roadmap, return the top three execution risks and the "
            "earliest signals that would force a re-plan.\n\n"
            "4) Launch comms pack. Given a feature one-pager, return a tweet, a LinkedIn post, a blog draft, "
            "a help-center article, and an internal announcement.\n\n"
            "The full library walks through twelve prompts with concrete examples and pitfalls."
        ),
        "category": "ai-tools",
        "tags": ["prompts", "product-management", "templates"],
        "image_url": IMG["ai_tools_1"],
        "author": "Ana Petrov",
        "reading_time": 8,
        "featured": False,
        "trending": True,
        "created_at": _iso(0),
        "updated_at": _iso(0),
    },
    {
        "title": "How to Build a RAG Pipeline That Actually Stays Accurate",
        "slug": "how-to-build-rag-pipeline-stays-accurate",
        "excerpt": "A pragmatic walkthrough of chunking, retrieval, re-ranking, and evaluation that survives real production data.",
        "content": (
            "Retrieval-augmented generation looks straightforward in a demo and gets brittle the moment it "
            "meets real corporate data. This guide walks through the parts that matter in production.\n\n"
            "Start with content hygiene. Strip boilerplate, preserve semantic structure, and store metadata "
            "that retrieval can actually filter on. Then choose a chunking strategy that respects document "
            "shape rather than a one-size-fits-all character count.\n\n"
            "Add a re-ranker. Use evals from day one. Track three metrics: faithfulness, answer relevance, and "
            "context utilization. Optimize them together, not one at a time."
        ),
        "category": "ai-tools",
        "tags": ["rag", "tutorial", "evals", "production"],
        "image_url": IMG["ai_tools_2"],
        "author": "Wei Zhang",
        "reading_time": 9,
        "trending": True,
        "created_at": _iso(1),
        "updated_at": _iso(1),
    },
    {
        "title": "Best AI Tools for Writers in 2026",
        "slug": "best-ai-tools-for-writers-2026",
        "excerpt": "From idea generation to copy editing, here are the tools that earn their seat in a serious writer's stack.",
        "content": (
            "The writer's stack has matured. A short list of tools now covers the entire arc: ideation, "
            "outlining, drafting, fact-checking, line editing, and publishing.\n\n"
            "For ideation, broad-shouldered LLMs still win. For outlining, structured assistants that respect "
            "your voice are the new standard. For line editing, narrow specialists outperform generalists on "
            "clarity and rhythm. We highlight twelve picks across the workflow."
        ),
        "category": "ai-tools",
        "tags": ["writing", "tools", "roundup"],
        "image_url": IMG["ai_tools_3"],
        "author": "Helen Wright",
        "reading_time": 5,
        "created_at": _iso(2),
        "updated_at": _iso(2),
    },
    {
        "title": "Designing Evals: A Field Guide for AI Builders",
        "slug": "designing-evals-field-guide-for-ai-builders",
        "excerpt": "Stop relying on vibes. Build evals that catch regressions before users do.",
        "content": (
            "Evaluations are the unglamorous infrastructure that keeps AI products honest. This field guide "
            "covers the three layers that every AI team needs: unit-level evals, scenario evals, and live "
            "production telemetry.\n\n"
            "Unit-level evals catch regressions in narrow capabilities. Scenario evals catch failures in "
            "end-to-end workflows. Production telemetry catches the drift that neither of the first two will "
            "see in time."
        ),
        "category": "ai-tools",
        "tags": ["evals", "tutorial", "quality"],
        "image_url": IMG["ai_tools_4"],
        "author": "Marcus Lee",
        "reading_time": 7,
        "created_at": _iso(3),
        "updated_at": _iso(3),
    },
    {
        "title": "Prompt Engineering Patterns That Still Work in 2026",
        "slug": "prompt-engineering-patterns-still-work-2026",
        "excerpt": "Models keep getting smarter, but a handful of patterns continue to drive outsized quality gains.",
        "content": (
            "Models have improved enough that many old tricks are obsolete. But a few patterns still pay "
            "rent: explicit role assignment, structured output schemas, few-shot anchoring on edge cases, "
            "and decomposition for multi-step tasks.\n\n"
            "Each pattern is a tool, not a religion. Pick the right one for the task and measure the lift."
        ),
        "category": "ai-tools",
        "tags": ["prompts", "patterns", "tutorial"],
        "image_url": IMG["ai_tools_5"],
        "author": "Priya Natarajan",
        "reading_time": 6,
        "created_at": _iso(4),
        "updated_at": _iso(4),
    },
]
