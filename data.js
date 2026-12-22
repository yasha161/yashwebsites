// @yashwebsites — Resource Hub Data
// Add a new object inside `resources` (or move from `comingSoon`) whenever a new video/reel is published.

window.YASH_HUB_DATA = {
  brand: {
    handle: "@yashwebsites",
    name: "Yash Arora",
    tagline: "Free web dev tools, verified AI prompts, and downloadable PDF guides from every reel.",
    instagramUrl: "https://www.instagram.com/yashwebsites/",
    youtubeUrl: "https://www.youtube.com/@yashwebsites",
  },

  categories: [
    { id: "all", label: "All Resources" },
    { id: "ai-systems", label: "AI Systems & Agents" },
    { id: "web-builders", label: "Web Builders & UI" },
    { id: "free-tools", label: "Free Utility Websites" },
    { id: "study-guides", label: "Board Study Guides" },
    { id: "coming-soon", label: "Next Reels (Coming Soon)" },
  ],

  resources: [
    {
      id: "ebook-selling-part2",
      category: "free-tools",
      categoryLabel: "Free Utility Websites",
      status: "live",
      badge: "NEW REEL • E-BOOK PART 2",
      keyword: "SELL",
      title: "E-Book Selling Part 2: Pricing, UPI Checkout & Auto-Delivery",
      description:
        "Turn your Canva PDF into an automatic ₹99–₹199 checkout link with Topmate, Cosmofeed, or Gumroad — instant PDF delivery with zero manual WhatsApp sends.",
      tools: [
        { name: "Topmate", url: "https://topmate.io/", tag: "India UPI + Digital" },
        { name: "Cosmofeed", url: "https://cosmofeed.com/", tag: "Creator Checkout" },
        { name: "Gumroad", url: "https://gumroad.com/", tag: "Global Cards" },
      ],
      pdf: {
        label: "Download Part 2 Setup Checklist (PDF)",
        file: "downloads/Ebook_Selling_Part2_Payment_Guide.pdf",
        size: "A4 Checkout Setup PDF",
      },
      promptTitle: "Product Page 3-Bullet Copy Template",
      promptText: `Write 3 short, trust-building product page bullets for my digital e-book priced at ₹[199]:
- Bullet 1: Exact problem solved + who it's for
- Bullet 2: Exact contents (pages, templates, checklist)
- Bullet 3: Instant delivery & quick win ("Finish in 20 mins")
Topic: [YOUR E-BOOK TOPIC]`,
    },
    {
      id: "ebook-selling-part1",
      category: "free-tools",
      categoryLabel: "Free Utility Websites",
      status: "live",
      badge: "NEW REEL • E-BOOK PART 1",
      keyword: "EBOOK",
      title: "E-Book Selling Part 1: Create From Scratch (₹0 Stack)",
      description:
        "Skip 100-page theory books. Use this 15-25 page 5-step blueprint, Canva A4 PDF setup, and clean font/color rule to build your first ₹199 e-book.",
      tools: [
        { name: "Canva (Free A4 PDF)", url: "https://www.canva.com/", tag: "Design + Export" },
        { name: "Google Docs", url: "https://docs.google.com/", tag: "Draft + Notes" },
      ],
      pdf: {
        label: "Download Part 1 Template Guide (PDF)",
        file: "downloads/Ebook_Selling_Part1_Template_Guide.pdf",
        size: "A4 5-Step Blueprint PDF",
      },
      promptTitle: "5-Step E-Book Outline Refiner Prompt",
      promptText: `Turn my rough notes below into a tight, zero-fluff 15-to-20-page e-book outline aimed at solving ONE problem fast. Use this exact 5-step structure:
1. Problem (2-3 pages)
2. Common Mistakes (3-4 pages)
3. Step-by-Step Roadmap (5-8 pages)
4. Copy-Paste Templates (3-6 pages)
5. 1-Page Printable Checklist

Notes: [PASTE YOUR RAW NOTES HERE]`,
    },
    {
      id: "mcp-usb-c-setup",
      category: "ai-systems",
      categoryLabel: "AI Systems & Agents",
      status: "live",
      badge: "NEW REEL • MCP USB-C",
      keyword: "MCP",
      title: "5-Min MCP Setup Guide (AI's Universal USB-C Cable)",
      description:
        "Stop copy-pasting between tabs. Connect Claude or Cursor directly to local folders, Notion/Sheets, and GitHub via 1 open standard (MCP).",
      tools: [
        { name: "MCP Official Servers", url: "https://github.com/modelcontextprotocol/servers", tag: "Open Protocol" },
        { name: "Claude Desktop", url: "https://claude.ai/download", tag: "MCP Host" },
        { name: "Cursor AI IDE", url: "https://www.cursor.com/", tag: "MCP IDE" },
      ],
      pdf: {
        label: "Download 5-Min MCP Setup (PDF)",
        file: "downloads/MCP_5Min_Setup_Guide.pdf",
        size: "A4 Config + Starter PDF",
      },
      promptTitle: "Starter MCP Config (claude_desktop_config.json / mcp.json)",
      promptText: `{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "C:/Users/YOUR_NAME/Documents/AI_Workspace"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": { "GITHUB_PERSONAL_ACCESS_TOKEN": "YOUR_GITHUB_PAT" }
    }
  }
}`,
    },
    {
      id: "physics-practical-cheat-sheet",
      category: "study-guides",
      categoryLabel: "Board Study Guides",
      status: "live",
      badge: "NEW REEL • PHYSICS LAB",
      keyword: "PHYSICS",
      title: "Class 12 Physics Practical & Viva 30/30 Cheat Sheet",
      description:
        "Stop losing practical marks: 3 lab reading checks (Meter Bridge 30-70 cm, Lens zero parallax, Ammeter/Screw Gauge zero error) plus top examiner viva questions.",
      tools: [
        { name: "NotebookLM (Free Study AI)", url: "https://notebooklm.google.com/", tag: "Upload Notes & Quiz" },
        { name: "Olabs Simulator", url: "https://www.olabs.edu.in/", tag: "Virtual Physics Lab" },
      ],
      pdf: {
        label: "Download Physics Cheat Sheet (PDF)",
        file: "downloads/Class12_Physics_Practical_Viva_Cheat_Sheet.pdf",
        size: "A4 Lab + Viva PDF",
      },
      promptTitle: "Viva Rapid-Fire Practice Prompt (Use with AI)",
      promptText: `Act as a strict CBSE/RBSE Class 12 Physics external examiner. Quiz me one viva question at a time on Meter Bridge, Convex Lens Parallax, P-N Junction Diode, Galvanometer Conversion, and Least Count/Zero Error. Wait for my answer, grade it out of 5, and give the crisp 1-line lab-ready explanation.`,
    },
    {
      id: "offline-private-ai",
      category: "ai-systems",
      categoryLabel: "AI Systems & Agents",
      status: "live",
      badge: "NEW REEL • OFFLINE AI",
      keyword: "OFFLINE",
      title: "100% Free & Offline Private AI (Ollama + AnythingLLM)",
      description:
        "Run open-source AI models like Llama & Mistral completely offline on your laptop with zero API bills and zero bytes uploaded to the cloud.",
      tools: [
        { name: "Ollama", url: "https://ollama.com/", tag: "Offline Model Engine" },
        { name: "AnythingLLM", url: "https://anythingllm.com/", tag: "Local Chat UI" },
      ],
      pdf: {
        label: "Download 3-Step Offline AI Guide (PDF)",
        file: "downloads/Ollama_AnythingLLM_Offline_AI_Guide.pdf",
        size: "A4 3-Step Setup PDF",
      },
      promptTitle: "Offline Setup Commands & Workspace Prompt",
      promptText: `# STEP 1 — Install Ollama (ollama.com) & Pull Model:
ollama run llama3.2

# STEP 2 — Connect AnythingLLM Desktop (anythingllm.com) to Ollama
# Drag private PDFs, codebases & notes into your local Workspace.

# STEP 3 — Local RAG System Prompt (Copy & Paste):
You are my private local research & code assistant. Answer strictly using the embedded documents inside this workspace. Cite the exact filename for every claim and keep answers concise.`,
    },
    {
      id: "ai-design-skill-pack",
      category: "ai-systems",
      categoryLabel: "AI Systems & Agents",
      status: "live",
      badge: "REEL • SKILL.MD",
      keyword: "SKILL",
      title: "3 Tested AI Design Skill Files (Pro UI System)",
      description:
        "Add these 3 lightweight SKILL.md rules files to Claude, Gemini, or Cursor so every AI-generated website follows clean studio typography and layout standards.",
      tools: [
        { name: "Claude AI", url: "https://claude.ai/", tag: "Skill Support" },
        { name: "Google AI Studio", url: "https://aistudio.google.com/", tag: "Free System Rules" },
        { name: "Cursor / Antigravity", url: "https://www.cursor.com/", tag: "AI IDE" },
      ],
      pdf: {
        label: "Download 3 Skill Files Pack (PDF)",
        file: "downloads/3_AI_Design_Skill_Files_Pack.pdf",
        size: "A4 3-Skill Pack PDF",
      },
      promptTitle: "Master Design SKILL.md (Copy & Paste)",
      promptText: `# DESIGN_SKILL.md — Clean Studio Aesthetic
1. Palette: Pure White (#FFFFFF) or Warm Paper (#F7F2E4) background + Deep Ink (#0F172A) text.
2. Ban generic purple/indigo neon gradients, glowing orbs, and floating SaaS blobs.
3. Cards: Crisp 2px solid #0F172A borders with sharp offset drop-shadows.
4. Typography: Pair bold display headlines (tight tracking) with high-contrast clean sans body.
5. Layout: Mobile-first single column below 720px; zero horizontal overflow.`,
    },
    {
      id: "jarvis-workflow",
      category: "ai-systems",
      categoryLabel: "AI Systems & Agents",
      status: "live",
      badge: "VIDEO #01 • 16:9",
      keyword: "JARVIS",
      title: "Personal JARVIS AI Workflow (3 Free Tools)",
      description:
        "Generate responsive SaaS landing pages (47s), tailored client proposals (12s), and automated code reviews (8s) using official free tiers.",
      tools: [
        { name: "Google Gemini", url: "https://aistudio.google.com/", tag: "UI + Code" },
        { name: "Claude AI", url: "https://claude.ai/", tag: "Code Review + Copy" },
        { name: "n8n / Automation", url: "https://n8n.io/", tag: "Workflow" },
      ],
      pdf: {
        label: "Download JARVIS Blueprint (PDF)",
        file: "downloads/JARVIS_Personal_AI_Blueprint.pdf",
        size: "A4 Step-by-Step PDF",
      },
      promptTitle: "JARVIS 3-Command Prompt Stack",
      promptText: `1) SAAS LANDING PAGE PROMPT:
Act as a Senior Product Designer & Frontend Engineer. Based on this client brief: [PASTE BRIEF], build a modern responsive SaaS landing page in React + Tailwind CSS with Hero, Social Proof, Features, Pricing, FAQ & CTA Footer.

2) PROPOSAL EMAIL PROMPT:
Write a concise, high-trust client proposal email in my direct tone. Project scope: [WEBSITE]. Include deliverables, pricing ([AMOUNT]), 48-hr timeline, and 1 clear kickoff step.

3) CODE REVIEW PROMPT:
Review this code like a Staff Engineer before production deploy. Flag runtime crash risks, missing await/null-safety bugs, mobile layout issues, and return the clean fixed code.`,
    },
    {
      id: "sketch-to-website",
      category: "web-builders",
      categoryLabel: "Web Builders & UI",
      status: "live",
      badge: "VIDEO #02 • 16:9",
      keyword: "SKETCH",
      title: "Paper Sketch / Screenshot to Live Website",
      description:
        "Turn any rough notebook wireframe or UI screenshot into clean responsive HTML/Tailwind code in 30 seconds inside Google AI Studio.",
      tools: [
        { name: "Google AI Studio", url: "https://aistudio.google.com/", tag: "Free Multimodal" },
        { name: "Tailwind CSS", url: "https://tailwindcss.com/", tag: "Styling" },
        { name: "Vercel Deploy", url: "https://vercel.com/", tag: "Free Hosting" },
      ],
      pdf: {
        label: "Download Sketch Guide (PDF)",
        file: "downloads/Sketch_To_Website_Prompt_Pack.pdf",
        size: "A4 Prompt & Tips PDF",
      },
      promptTitle: "Google AI Studio Sketch-to-Website Prompt",
      promptText: `Convert this into a modern responsive website.
Requirements:
- Preserve the exact layout hierarchy shown in the sketch/screenshot.
- Use clean, modern typography, generous whitespace, and crisp contrast.
- Make it 100% mobile-responsive with Tailwind CSS.
- Add subtle hover micro-interactions and clean SVG icons.
- Return a complete, self-contained HTML file ready to preview and deploy.`,
    },
    {
      id: "tinywow-free-tools",
      category: "free-tools",
      categoryLabel: "Free Utility Websites",
      status: "live",
      badge: "REEL PART 01 • 9:16",
      keyword: "TINYWOW",
      title: "TinyWow — 200+ Free Online Utility Tools",
      description:
        "Free browser-based PDF editor, background remover, file compressor, and writing utilities with zero watermarks or forced sign-ups.",
      tools: [
        { name: "TinyWow.com", url: "https://tinywow.com/", tag: "200+ Free Tools" },
      ],
      pdf: {
        label: "Download TinyWow Cheat Sheet (PDF)",
        file: "downloads/Illegal_Websites_P1_TinyWow_Guide.pdf",
        size: "A4 Tools Guide PDF",
      },
      promptTitle: "TinyWow Quick Access Summary",
      promptText: `URL: https://tinywow.com
Cost: Free (No Credit Card, No Watermark, No Forced Sign-Up)

Top Categories:
• PDF Tools: Merge, Split, Compress, Unlock, PDF to Word
• Image Tools: Background Remover, Object Eraser, Upscaler
• Video Tools: Compressor, GIF Maker, Audio Extract
• AI Writers: Paragraph Rewriter, Summarizer, Grammar Fix`,
    },
    {
      id: "1-click-3d-website",
      category: "web-builders",
      categoryLabel: "Web Builders & UI",
      status: "live",
      badge: "SYSTEM GUIDE • 3D",
      keyword: "3D",
      title: "1-Click 3D Website AI Prompt System",
      description:
        "Framework for building interactive 3D hero sections, spatial typography, and studio-grade agency portfolios with AI tools.",
      tools: [
        { name: "v0 by Vercel", url: "https://v0.dev/", tag: "React + 3D UI" },
        { name: "Framer", url: "https://www.framer.com/", tag: "No-Code Motion" },
        { name: "Spline 3D", url: "https://spline.design/", tag: "3D Scenes" },
      ],
      pdf: {
        label: "Download 3D Website Guide (PDF)",
        file: "downloads/1_Click_3D_Website_Prompt_Guide.pdf",
        size: "A4 System Guide PDF",
      },
      promptTitle: "3D Website Hero Prompt",
      promptText: `Design a crisp editorial hero section for a creative studio featuring an interactive 3D centerpiece, sharp monochrome typography, clean grid background, and smooth spring hover states using React + Tailwind CSS.`,
    },
  ],

  comingSoon: [
    {
      id: "jarvis-live-setup",
      category: "ai-systems",
      categoryLabel: "AI Systems & Agents",
      badge: "COMING SOON // NEXT REEL",
      keyword: "JARVIS LIVE",
      title: "JARVIS Live Step-by-Step Screen Setup",
      description:
        "Full screen-recorded walkthrough connecting Gemini, Claude, and lightweight automation from scratch.",
      expectedDeliverable: "Live Setup Video + Workflow Template PDF",
    },
    {
      id: "hidden-free-tools-p2",
      category: "free-tools",
      categoryLabel: "Free Utility Websites",
      badge: "COMING SOON // PART 02",
      keyword: "PART 2",
      title: "Top Free Alternatives to Paid SaaS Tools (Part 2)",
      description:
        "3 more browser-based open-access web tools for designers and developers to save monthly subscription costs.",
      expectedDeliverable: "3 Verified Links + Bookmark Pack PDF",
    },
    {
      id: "zero-rupee-challenge",
      category: "web-builders",
      categoryLabel: "Web Builders & UI",
      badge: "COMING SOON // CHALLENGE",
      keyword: "ZERO",
      title: "Zero-Budget Website Build — Local Business Live Launch",
      description:
        "Building and deploying a fast, responsive website for a real small business on free-tier infrastructure.",
      expectedDeliverable: "Free Template Link + Hosting Checklist PDF",
    },
    {
      id: "vibe-coding-saas",
      category: "ai-systems",
      categoryLabel: "AI Systems & Agents",
      badge: "IN PRODUCTION",
      keyword: "SAAS",
      title: "Prompt-to-App: Full-Stack Web Dashboard",
      description:
        "Structuring prompts and system skills to scaffold clean authentication, database, and UI components reliably.",
      expectedDeliverable: "Starter Prompt Kit + Stack Sheet PDF",
    },
  ],
};
