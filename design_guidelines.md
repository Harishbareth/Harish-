{
  "brand": {
    "name": "NewsCop",
    "attributes": [
      "professional",
      "minimal",
      "fast",
      "typography-first",
      "trustworthy",
      "mobile-first",
      "SEO-friendly"
    ],
    "visual_personality": {
      "style_fusion": [
        "Swiss/International Typographic Style (grid + hierarchy)",
        "Editorial newspaper reading ergonomics (serif headlines + calm rhythm)",
        "Modern card UI (subtle borders, soft elevation, no heavy shadows)"
      ],
      "do_not": [
        "No flashy gradients, no neon blues, no heavy motion",
        "No centered page-wide text alignment",
        "No purple gradients or saturated multi-layer gradients"
      ]
    }
  },
  "design_tokens": {
    "css_custom_properties": {
      "notes": "Implement as CSS variables in /frontend/src/index.css under :root and .dark. Keep shadcn HSL variables but map them to this semantic system (or replace carefully).",
      "primitives": {
        "blue_950": "#0B1F3A",
        "blue_900": "#0D2A4D",
        "blue_800": "#123B6B",
        "blue_700": "#1B4F8A",
        "blue_600": "#2563EB",
        "blue_500": "#2F7CF6",
        "blue_200": "#BFD9FF",
        "slate_950": "#0B0F14",
        "slate_900": "#111827",
        "slate_850": "#151C26",
        "slate_800": "#1F2937",
        "slate_700": "#334155",
        "slate_600": "#475569",
        "slate_500": "#64748B",
        "slate_300": "#CBD5E1",
        "slate_200": "#E2E8F0",
        "slate_100": "#F1F5F9",
        "white": "#FFFFFF"
      },
      "semantic_light": {
        "--nc-bg-canvas": "#FFFFFF",
        "--nc-bg-subtle": "#F6F8FB",
        "--nc-surface": "#FFFFFF",
        "--nc-surface-2": "#F1F5F9",
        "--nc-text": "#0F172A",
        "--nc-text-muted": "#475569",
        "--nc-text-faint": "#64748B",
        "--nc-border": "#E2E8F0",
        "--nc-border-strong": "#CBD5E1",
        "--nc-link": "#1B4F8A",
        "--nc-link-hover": "#123B6B",
        "--nc-primary": "#2563EB",
        "--nc-primary-hover": "#1D4ED8",
        "--nc-primary-foreground": "#FFFFFF",
        "--nc-focus-ring": "#2F7CF6",
        "--nc-success": "#0F766E",
        "--nc-warning": "#B45309",
        "--nc-danger": "#B91C1C"
      },
      "semantic_dark": {
        "--nc-bg-canvas": "#0B0F14",
        "--nc-bg-subtle": "#0F1621",
        "--nc-surface": "#111827",
        "--nc-surface-2": "#151C26",
        "--nc-text": "#E6EDF7",
        "--nc-text-muted": "#AAB7C7",
        "--nc-text-faint": "#8FA0B5",
        "--nc-border": "#243244",
        "--nc-border-strong": "#334155",
        "--nc-link": "#86CBFF",
        "--nc-link-hover": "#BFD9FF",
        "--nc-primary": "#5BB6FF",
        "--nc-primary-hover": "#86CBFF",
        "--nc-primary-foreground": "#0B0F14",
        "--nc-focus-ring": "#7CC1FF",
        "--nc-success": "#2DD4BF",
        "--nc-warning": "#FBBF24",
        "--nc-danger": "#F87171"
      },
      "radius_shadow_spacing": {
        "--radius-sm": "10px",
        "--radius-md": "14px",
        "--radius-lg": "18px",
        "--shadow-1": "0 1px 0 rgba(15, 23, 42, 0.06), 0 8px 24px rgba(15, 23, 42, 0.06)",
        "--shadow-1-dark": "0 1px 0 rgba(0, 0, 0, 0.35), 0 10px 28px rgba(0, 0, 0, 0.35)",
        "--container-max": "1120px",
        "--gutter": "16px",
        "--gutter-md": "24px"
      }
    },
    "tailwind_usage": {
      "notes": "Prefer Tailwind utilities + shadcn tokens. Use semantic classes via CSS vars when needed (e.g., bg-[color:var(--nc-bg-canvas)]).",
      "recommended_backgrounds": [
        "bg-background text-foreground (shadcn base)",
        "bg-[color:var(--nc-bg-canvas)]",
        "bg-[color:var(--nc-bg-subtle)]"
      ],
      "borders": [
        "border border-border",
        "border-[color:var(--nc-border)]"
      ]
    }
  },
  "typography": {
    "font_pairing": {
      "headings_serif": {
        "family": "Spectral",
        "fallback": "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif",
        "usage": "Article titles, hero headline, section headers"
      },
      "body_sans": {
        "family": "IBM Plex Sans",
        "fallback": "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial",
        "usage": "Body text, UI labels, metadata, admin"
      },
      "mono_optional": {
        "family": "IBM Plex Mono",
        "usage": "Admin IDs, slugs, code snippets in tutorials"
      },
      "google_fonts_import": "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Spectral:wght@500;600;700&display=swap"
    },
    "scale": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl",
      "h2": "text-base md:text-lg",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    },
    "reading_defaults": {
      "article_max_width": "max-w-[72ch]",
      "line_height": "leading-7 md:leading-8",
      "paragraph_spacing": "space-y-5",
      "link_style": "underline underline-offset-4 decoration-[color:var(--nc-border-strong)] hover:decoration-[color:var(--nc-link)]"
    },
    "heading_styles": {
      "hero_title": "font-[family:var(--font-serif)] tracking-[-0.02em]",
      "section_title": "font-[family:var(--font-serif)] tracking-[-0.01em]",
      "ui_text": "font-[family:var(--font-sans)]"
    }
  },
  "layout": {
    "grid_and_container": {
      "container": "mx-auto w-full max-w-[1120px] px-4 md:px-6",
      "homepage_sections": "space-y-10 md:space-y-14",
      "card_grids": {
        "mobile": "grid grid-cols-1 gap-4",
        "tablet": "md:grid-cols-2 md:gap-5",
        "desktop": "lg:grid-cols-3 lg:gap-6"
      },
      "article_page": {
        "layout": "container + centered reading column",
        "content": "mx-auto max-w-[72ch]",
        "toc_optional": "hidden lg:block lg:sticky lg:top-24"
      }
    },
    "breakpoints": {
      "mobile_first": true,
      "tailwind": {
        "sm": "640px",
        "md": "768px",
        "lg": "1024px",
        "xl": "1280px"
      }
    }
  },
  "components": {
    "component_path": {
      "shadcn_primary": [
        "/app/frontend/src/components/ui/button.jsx",
        "/app/frontend/src/components/ui/card.jsx",
        "/app/frontend/src/components/ui/input.jsx",
        "/app/frontend/src/components/ui/textarea.jsx",
        "/app/frontend/src/components/ui/navigation-menu.jsx",
        "/app/frontend/src/components/ui/dropdown-menu.jsx",
        "/app/frontend/src/components/ui/sheet.jsx",
        "/app/frontend/src/components/ui/switch.jsx",
        "/app/frontend/src/components/ui/badge.jsx",
        "/app/frontend/src/components/ui/pagination.jsx",
        "/app/frontend/src/components/ui/table.jsx",
        "/app/frontend/src/components/ui/dialog.jsx",
        "/app/frontend/src/components/ui/sonner.jsx",
        "/app/frontend/src/components/ui/skeleton.jsx",
        "/app/frontend/src/components/ui/separator.jsx",
        "/app/frontend/src/components/ui/breadcrumb.jsx"
      ],
      "notes": "Use these .jsx components only (project is JS). Avoid raw HTML dropdowns/toasts; use shadcn components."
    },
    "header_nav": {
      "structure": [
        "Sticky top header (logo + search + language + dark toggle)",
        "Secondary nav row (Trending / AI News / AI Tools)"
      ],
      "sticky_behavior": {
        "class": "sticky top-0 z-50",
        "surface": "bg-[color:var(--nc-bg-canvas)]/95 backdrop-blur supports-[backdrop-filter]:bg-[color:var(--nc-bg-canvas)]/80",
        "border": "border-b border-[color:var(--nc-border)]",
        "shadow": "shadow-[0_1px_0_rgba(15,23,42,0.06)] dark:shadow-[0_1px_0_rgba(0,0,0,0.35)]"
      },
      "search": {
        "component": "Input + Command (optional later)",
        "mobile": "Search icon opens Sheet with full-width search input",
        "desktop": "Inline search input (max-w-[420px])",
        "data_testid": "site-header-search-input"
      },
      "language_selector": {
        "component": "DropdownMenu",
        "decorative": true,
        "data_testid": "site-header-language-selector"
      },
      "dark_mode_toggle": {
        "component": "Switch",
        "persistence": "localStorage key: nc-theme = 'light' | 'dark' (apply 'dark' class on html element)",
        "data_testid": "site-header-theme-toggle"
      },
      "nav_menu": {
        "component": "NavigationMenu (desktop) + Sheet (mobile)",
        "active_state": "text-[color:var(--nc-link)] font-medium + underline decoration-[color:var(--nc-link)] underline-offset-8",
        "data_testid": "site-primary-navigation"
      }
    },
    "hero_featured_article": {
      "layout": "Bento-like: image left/top, text right/bottom depending on breakpoint",
      "classes": {
        "wrapper": "grid gap-4 md:grid-cols-12 md:gap-6",
        "image": "md:col-span-7 overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--nc-border)]",
        "content": "md:col-span-5 flex flex-col justify-between rounded-[var(--radius-lg)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] p-5 md:p-6"
      },
      "meta": {
        "category_badge": "Badge variant='secondary' with subtle blue tint",
        "timestamp": "text-xs text-[color:var(--nc-text-faint)]"
      },
      "cta": {
        "primary": "Button (primary) 'Read story'",
        "secondary": "Button variant='ghost' 'Save' (optional)"
      },
      "data_testid": {
        "container": "home-hero-featured",
        "read_button": "home-hero-read-button"
      }
    },
    "article_cards": {
      "variants": {
        "standard": {
          "use": "Category lists + sections",
          "structure": "thumbnail (16:9) + category badge + title + excerpt (2 lines) + meta row",
          "component": "Card",
          "classes": {
            "card": "group rounded-[var(--radius-md)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface)] shadow-none hover:shadow-[var(--shadow-1)] dark:hover:shadow-[var(--shadow-1-dark)] transition-shadow",
            "thumb": "overflow-hidden rounded-[calc(var(--radius-md)-2px)] border border-[color:var(--nc-border)]",
            "title": "font-[family:var(--font-serif)] text-lg leading-snug tracking-[-0.01em] group-hover:text-[color:var(--nc-link)]",
            "excerpt": "text-sm text-[color:var(--nc-text-muted)] line-clamp-2",
            "meta": "mt-3 flex items-center justify-between text-xs text-[color:var(--nc-text-faint)]"
          },
          "interaction": "On hover: only shadow + title color shift; no translateY",
          "data_testid": "article-card"
        },
        "compact": {
          "use": "Trending list (dense)",
          "structure": "small thumb + title + meta",
          "classes": {
            "row": "flex gap-3",
            "thumb": "h-16 w-24 shrink-0 overflow-hidden rounded-md border border-[color:var(--nc-border)]",
            "title": "text-sm font-medium leading-snug",
            "meta": "text-xs text-[color:var(--nc-text-faint)]"
          },
          "data_testid": "trending-compact-card"
        },
        "featured_inline": {
          "use": "Top of category page",
          "structure": "wide image + overlay label (solid, not gradient) + big title",
          "classes": {
            "wrap": "relative overflow-hidden rounded-[var(--radius-lg)] border border-[color:var(--nc-border)]",
            "label": "absolute left-4 top-4 rounded-full bg-[color:var(--nc-surface)] px-3 py-1 text-xs text-[color:var(--nc-text)] border border-[color:var(--nc-border)]",
            "title": "absolute bottom-4 left-4 right-4 font-[family:var(--font-serif)] text-2xl md:text-3xl text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]"
          },
          "data_testid": "category-featured-card"
        }
      }
    },
    "article_page": {
      "structure": [
        "Breadcrumb",
        "Title + dek (subtitle)",
        "Meta row (author/date/reading time)",
        "Hero image",
        "Body (prose) + inline callouts",
        "Related articles"
      ],
      "typography": {
        "title": "font-[family:var(--font-serif)] text-4xl sm:text-5xl tracking-[-0.02em]",
        "dek": "mt-3 text-base md:text-lg text-[color:var(--nc-text-muted)]",
        "body": "prose prose-slate dark:prose-invert max-w-none prose-p:leading-7 md:prose-p:leading-8 prose-a:text-[color:var(--nc-link)] prose-a:underline prose-a:underline-offset-4",
        "blockquote": "border-l-2 border-[color:var(--nc-border-strong)] pl-4 italic text-[color:var(--nc-text-muted)]"
      },
      "reading_surface": {
        "background": "Keep article body on canvas (no tinted card) for maximum readability",
        "inline_callout": "Card with bg-[color:var(--nc-surface-2)] and border"
      },
      "data_testid": {
        "title": "article-title",
        "content": "article-content"
      }
    },
    "newsletter": {
      "layout": "Calm band section with subtle background (no gradient).",
      "classes": {
        "section": "rounded-[var(--radius-lg)] border border-[color:var(--nc-border)] bg-[color:var(--nc-surface-2)] p-5 md:p-7",
        "input": "h-11",
        "button": "h-11"
      },
      "form": {
        "components": ["Input", "Button"],
        "validation": "Inline error text below input",
        "data_testid": {
          "email": "newsletter-email-input",
          "submit": "newsletter-submit-button",
          "success": "newsletter-success-message",
          "error": "newsletter-error-message"
        }
      }
    },
    "forms_contact_admin": {
      "contact": {
        "components": ["Form", "Input", "Textarea", "Button"],
        "layout": "Single column on mobile; 2-column name/email on md",
        "data_testid": {
          "name": "contact-name-input",
          "email": "contact-email-input",
          "message": "contact-message-textarea",
          "submit": "contact-submit-button"
        }
      },
      "admin": {
        "layout": "Left rail nav (desktop) + top bar (mobile)",
        "components": ["Table", "Dialog", "Input", "Textarea", "Select", "Button", "Pagination"],
        "table": {
          "density": "compact",
          "row_hover": "hover:bg-[color:var(--nc-bg-subtle)]",
          "data_testid": "admin-articles-table"
        },
        "auth": {
          "data_testid": {
            "username": "admin-login-username-input",
            "password": "admin-login-password-input",
            "submit": "admin-login-submit-button"
          }
        }
      }
    },
    "buttons": {
      "style": "Professional / Corporate",
      "variants": {
        "primary": {
          "use": "Main CTAs (Read, Subscribe, Save changes)",
          "classes": "bg-[color:var(--nc-primary)] text-[color:var(--nc-primary-foreground)] hover:bg-[color:var(--nc-primary-hover)] focus-visible:ring-2 focus-visible:ring-[color:var(--nc-focus-ring)] focus-visible:ring-offset-2",
          "radius": "rounded-[10px]"
        },
        "secondary": {
          "use": "Less prominent actions",
          "classes": "bg-[color:var(--nc-surface-2)] text-[color:var(--nc-text)] border border-[color:var(--nc-border)] hover:bg-[color:var(--nc-bg-subtle)]",
          "radius": "rounded-[10px]"
        },
        "ghost": {
          "use": "Header icons, subtle actions",
          "classes": "hover:bg-[color:var(--nc-bg-subtle)]",
          "radius": "rounded-[10px]"
        }
      },
      "motion": {
        "hover": "transition-colors transition-shadow duration-150",
        "press": "active:scale-[0.98] (only on buttons)",
        "no_universal_transition": true
      },
      "data_testid": "button"
    },
    "search_results": {
      "pattern": "Search query summary + results list + pagination",
      "empty_state": {
        "component": "Card + muted text + suggestion chips (Badge)"
      },
      "data_testid": {
        "query": "search-query-text",
        "results": "search-results-list"
      }
    },
    "loading_states": {
      "component": "Skeleton",
      "patterns": [
        "Hero skeleton (image block + text lines)",
        "Card grid skeleton (3-6 cards)",
        "Article page skeleton (title + paragraphs)"
      ],
      "data_testid": "loading-skeleton"
    }
  },
  "motion_microinteractions": {
    "principles": [
      "Subtle, fast, and purposeful (news site).",
      "Prefer opacity/blur/box-shadow changes over movement.",
      "Respect prefers-reduced-motion."
    ],
    "recommended": {
      "header": "On scroll: add border/shadow only (no shrinking animation).",
      "cards": "Hover: shadow + title color shift; image slight scale (1.02) optional on desktop only.",
      "links": "Underline decoration color transitions (transition-colors).",
      "page_transitions": "Avoid route-wide animations; keep instant for speed perception."
    },
    "framer_motion": {
      "use": "Optional for small entrance fades only",
      "install": "npm i framer-motion",
      "pattern": "motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:0.18}}",
      "guard": "Disable when prefers-reduced-motion"
    }
  },
  "dark_mode": {
    "strategy": {
      "method": "class",
      "apply_to": "<html> element",
      "persistence": "localStorage nc-theme",
      "initial": "Prefer system if no stored value"
    },
    "implementation_scaffold_js": {
      "theme_init": "const stored = localStorage.getItem('nc-theme'); const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches; const theme = stored ?? (prefersDark ? 'dark' : 'light'); document.documentElement.classList.toggle('dark', theme === 'dark');",
      "toggle": "const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark'; document.documentElement.classList.toggle('dark', next === 'dark'); localStorage.setItem('nc-theme', next);"
    }
  },
  "seo_semantics": {
    "structure": [
      "One H1 per page (article title on Article page; 'NewsCop' on Home).",
      "Use <main>, <header>, <nav>, <article>, <section>, <footer>.",
      "Use Breadcrumb component for Article + Category pages.",
      "Use descriptive link text (no 'click here')."
    ],
    "performance": [
      "Prefer responsive images with width/height set to avoid CLS.",
      "Use lazy loading for below-the-fold thumbnails.",
      "Avoid heavy animation libraries unless necessary."
    ]
  },
  "accessibility": {
    "requirements": [
      "WCAG AA contrast for text and interactive elements.",
      "Visible focus ring using --nc-focus-ring.",
      "Tap targets >= 44px height for primary controls.",
      "Respect prefers-reduced-motion.",
      "Use aria-label for icon-only buttons."
    ],
    "testing": {
      "data_testid_rule": "All interactive and key informational elements MUST include data-testid in kebab-case describing role (e.g., data-testid='home-hero-read-button')."
    }
  },
  "image_urls": {
    "hero_featured": [
      {
        "url": "https://images.unsplash.com/photo-1552072232-059f1a5d76c5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwYWJzdHJhY3QlMjBibHVlJTIwZWRpdG9yaWFsfGVufDB8fHxibHVlfDE3ODE4ODYxNTV8MA&ixlib=rb-4.1.0&q=85",
        "category": "Home hero / AI News",
        "description": "Abstract blue architectural curve; works as AI/tech featured hero"
      },
      {
        "url": "https://images.unsplash.com/photo-1524168948265-8f79ad8d4e33?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwzfHx0ZWNobm9sb2d5JTIwYWJzdHJhY3QlMjBibHVlJTIwZWRpdG9yaWFsfGVufDB8fHxibHVlfDE3ODE4ODYxNTV8MA&ixlib=rb-4.1.0&q=85",
        "category": "Home hero / Trending",
        "description": "Soft blue abstract texture; safe for economy/trending hero"
      }
    ],
    "thumbnails": [
      {
        "url": "https://images.unsplash.com/photo-1508416163602-e4eb39645e86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHw0fHx0ZWNobm9sb2d5JTIwYWJzdHJhY3QlMjBibHVlJTIwZWRpdG9yaWFsfGVufDB8fHxibHVlfDE3ODE4ODYxNTV8MA&ixlib=rb-4.1.0&q=85",
        "category": "Article thumbnails",
        "description": "Blue light macro; good for AI tools/tutorials thumbnails"
      },
      {
        "url": "https://images.unsplash.com/photo-1653549893012-b8b4fbe97630?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwyfHx0ZWNobm9sb2d5JTIwYWJzdHJhY3QlMjBibHVlJTIwZWRpdG9yaWFsfGVufDB8fHxibHVlfDE3ODE4ODYxNTV8MA&ixlib=rb-4.1.0&q=85",
        "category": "Article thumbnails",
        "description": "Futuristic circular render; use sparingly for AI industry updates"
      }
    ],
    "editorial_texture": [
      {
        "url": "https://images.unsplash.com/photo-1526050071463-2c476b162a4c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwyfHxtaW5pbWFsJTIwbmV3c3Jvb20lMjBlZGl0b3JpYWwlMjBhcnRpY2xlJTIwaGVyb3xlbnwwfHx8Ymx1ZXwxNzgxODg2MTUxfDA&ixlib=rb-4.1.0&q=85",
        "category": "About page header image",
        "description": "Minimal editorial book/print vibe; use as subtle banner"
      }
    ]
  },
  "instructions_to_main_agent": {
    "global_css_changes": [
      "Remove CRA default App.css centering styles; do not use .App { text-align:center }.",
      "Add Google Fonts import in index.html or index.css (preferred in index.html for performance).",
      "Define CSS vars for NewsCop semantic tokens in :root and .dark; map shadcn tokens to these values or replace shadcn HSL values with equivalent blue/gray palette.",
      "Ensure body uses IBM Plex Sans; headings use Spectral via utility classes or CSS variables (--font-sans/--font-serif)."
    ],
    "dark_mode": [
      "Implement theme init on app boot (e.g., in index.js) and toggle in header; persist to localStorage key 'nc-theme'.",
      "Use Tailwind dark: variants + CSS vars so components automatically adapt."
    ],
    "page_build_order": [
      "1) Header + Nav (sticky, mobile sheet)",
      "2) Home hero + 3 sections (Trending/AI News/AI Tools) using Card variants",
      "3) Article page typography (prose) + related cards",
      "4) Category + Search pages with Pagination",
      "5) Newsletter + Contact forms",
      "6) Admin table + CRUD dialogs"
    ],
    "testing_ids": [
      "Add data-testid to: header search, theme toggle, language selector, nav links, hero CTA, each article card link, pagination controls, newsletter form, contact form, admin login + CRUD actions."
    ],
    "iconography": {
      "library": "lucide-react",
      "usage": "Use icons for search, menu, moon/sun, external link; no emoji icons.",
      "data_testid": "icon-button"
    }
  },
  "general_ui_ux_design_guidelines": [
    "- You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms",
    "- You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text",
    "- NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json",
    "\n **GRADIENT RESTRICTION RULE**\nNEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc\nNEVER use dark gradients for logo, testimonial, footer etc\nNEVER let gradients cover more than 20% of the viewport.\nNEVER apply gradients to text-heavy content or reading areas.\nNEVER use gradients on small UI elements (<100px width).\nNEVER stack multiple gradient layers in the same viewport.\n\n**ENFORCEMENT RULE:**\n    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors\n\n**How and where to use:**\n   • Section backgrounds (not content backgrounds)\n   • Hero section header content. Eg: dark to light to dark color\n   • Decorative overlays and accent elements only\n   • Hero section with 2-3 mild color\n   • Gradients creation can be done for any angle say horizontal, vertical or diagonal\n\n- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**\n\n</Font Guidelines>\n\n- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead.\n   \n- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.\n\n- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.\n   \n- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly\n    Eg: - if it implies playful/energetic, choose a colorful scheme\n           - if it implies monochrome/minimal, choose a black–white/neutral scheme\n\n**Component Reuse:**\n\t- Prioritize using pre-existing components from src/components/ui when applicable\n\t- Create new components that match the style and conventions of existing components when needed\n\t- Examine existing components to understand the project's component patterns before creating new ones\n\n**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component\n\n**Best Practices:**\n\t- Use Shadcn/UI as the primary component library for consistency and accessibility\n\t- Import path: ./components/[component-name]\n\n**Export Conventions:**\n\t- Components MUST use named exports (export const ComponentName = ...)\n\t- Pages MUST use default exports (export default function PageName() {...})\n\n**Toasts:**\n  - Use `sonner` for toasts\n  - Sonner component are located in `/app/src/components/ui/sonner.tsx`\n\nUse 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals."
  ]
}
