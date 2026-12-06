// @yashwebsites — Resource Hub Data
// Nayi reel aur uske tools / PDFs add karne ke liye bas is array me ek new object add karein.

window.YASH_HUB_DATA = {
  brand: {
    handle: "@yashwebsites",
    name: "Yash Arora",
    tagline: "Har reel ke tools, prompts aur downloadable PDF blueprints — ek jagah, 100% free.",
    instagramUrl: "https://www.instagram.com/yashwebsites/",
    youtubeUrl: "https://www.youtube.com/@yashwebsites",
  },

  categories: [
    { id: "all", label: "All Resources" },
    { id: "ai-systems", label: "AI Systems & Agents" },
    { id: "web-builders", label: "Web Builders & UI" },
    { id: "free-tools", label: "Free Utility Websites" },
    { id: "coming-soon", label: "Next Reels (Coming Soon)" },
  ],

  resources: [
    {
      id: "ai-design-skill-pack",
      category: "ai-systems",
      categoryLabel: "AI Systems & Agents",
      status: "live",
      badge: "NEW REEL • SKILL.MD",
      keyword: "SKILL",
      title: "3 Tested AI Design Skill Files (Stop Ugly AI UI)",
      description:
        "Apne Claude, Gemini ya Cursor me yeh 3 SKILL.md rules add karo — generic purple gradient band karke har website senior designer look me pao.",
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
        "4-5 din ka client website project (47s), personalized proposal email (12s) aur bug-free code review (8s) — bina kisi paid software ke.",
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
        "Kisi bhi rough paper wireframe ya expensive agency website ka screenshot drop karke 30 seconds me clean responsive website code pao — ₹0 cost.",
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
      id: "illegal-websites-p1",
      category: "free-tools",
      categoryLabel: "Free Utility Websites",
      status: "live",
      badge: "REEL PART 01 • 9:16",
      keyword: "TINYWOW",
      title: "Illegal Websites Part 1: TinyWow (200+ Free Tools)",
      description:
        "PDF merge/compress, 1-click background remover, video compressor aur AI writing utilities — ₹4,999/mo subscriptions replace karne wali single website.",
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
Cost: ₹0 Free (No Credit Card, No Watermark, No Forced Sign-Up)

Top Categories:
• PDF Tools: Merge, Split, Compress, Unlock, PDF to Word
• Image Tools: Background Remover, Object Eraser, Upscaler
• Video Tools: Compressor, Reel Downloader, GIF Maker, Audio Extract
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
        "Interactive 3D sections, spatial typography aur high-converting agency portfolios banane ka proven AI prompt framework.",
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
        "Exact screen recording jahan main scratch se Gemini + Claude + automation connect karke live JARVIS workflow test karke dikhaunga.",
      expectedDeliverable: "Live Setup Video + Automation JSON Template PDF",
    },
    {
      id: "illegal-websites-p2",
      category: "free-tools",
      categoryLabel: "Free Utility Websites",
      badge: "COMING SOON // PART 02",
      keyword: "PART 2",
      title: "Illegal Websites Part 2 — Paid Software Killers",
      description:
        "3 aur underground free websites jo mehnge paid SaaS aur design subscriptions ka kaam ₹0 me kar deti hain.",
      expectedDeliverable: "3 Hidden Links + Bookmark Pack PDF",
    },
    {
      id: "zero-rupee-challenge",
      category: "web-builders",
      categoryLabel: "Web Builders & UI",
      badge: "COMING SOON // CHALLENGE",
      keyword: "ZERO",
      title: "₹0 Website Challenge — Local Business Live Build",
      description:
        "Bina domain, hosting aur coding pe ₹1 kharch kiye ek real local business ki complete website live launch karna.",
      expectedDeliverable: "Free Template Link + Hosting Checklist PDF",
    },
    {
      id: "vibe-coding-saas",
      category: "ai-systems",
      categoryLabel: "AI Systems & Agents",
      badge: "IN PRODUCTION",
      keyword: "SAAS",
      title: "Vibe Coding: Prompt Se Full-Stack Web App",
      description:
        "Authentication, database aur live dashboard sirf prompts se build karna — bina boilerplate likhe.",
      expectedDeliverable: "Starter Prompt Kit + Stack Sheet PDF",
    },
  ],
};
