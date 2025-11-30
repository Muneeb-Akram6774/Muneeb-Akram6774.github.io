export const projectsData = [
  {
    id: 1,
    title: "Inventory Management AI System",
    category: "inventory",
    description: "Automated stock sync & reorder rules. Result: reduced stockouts by 45% and cut manual hours by 12/wk.",
    tech: ["n8n", "OpenAI", "Airtable", "Webhooks"],
    problem: "An e-commerce company was losing sales due to frequent stockouts and spending 12+ hours per week manually tracking inventory across multiple warehouses and updating their systems.",
    solution: "Built an intelligent inventory management system using n8n that automatically syncs stock levels across warehouses, triggers reorder alerts based on predictive analytics, and updates all platforms in real-time. The AI analyzes historical sales patterns to optimize reorder timing and quantities.",
    impact: "Reduced stockouts by 45%, eliminated 12 hours of manual work per week, improved cash flow through optimized ordering, and increased customer satisfaction with 99% product availability.",
    techStack: ["n8n", "OpenAI GPT-4", "Airtable", "Webhooks", "Google Sheets", "Slack notifications"],
    demoNote: "Live demo showing real-time stock level monitoring and automated reorder workflow"
  },
  {
    id: 2,
    title: "Email Responder AI Agent",
    category: "email",
    description: "Intelligent email automation handling support inquiries with 90% accuracy and instant responses.",
    tech: ["n8n", "OpenAI", "Gmail API", "Pinecone"],
    problem: "A support team was drowning in 200+ daily emails, with response times averaging 8 hours. Common questions were being answered repeatedly, and urgent issues were getting buried in the queue.",
    solution: "Developed an AI-powered email responder that analyzes incoming support emails, categorizes them by urgency and topic, and generates contextual responses using RAG technology. The system learns from past successful responses stored in a vector database and escalates complex issues to human agents.",
    impact: "Response time dropped from 8 hours to under 1 minute for 90% of inquiries. Support team now focuses on complex issues only, handling 3x the ticket volume with the same headcount. Customer satisfaction scores increased by 40%.",
    techStack: ["n8n", "OpenAI GPT-4", "Gmail API", "Pinecone Vector DB", "Zapier integration", "Slack escalation"],
    demoNote: "Demo video showing email classification and automated response generation"
  },
  {
    id: 3,
    title: "RAG-based Data Analysis AI Agent",
    category: "rag",
    description: "Document analysis system that extracts insights from thousands of files, answering complex queries instantly.",
    tech: ["n8n", "OpenAI", "Pinecone", "Python"],
    problem: "A research team needed to analyze thousands of PDF documents, spreadsheets, and reports to extract specific insights. Manual search was taking days, and information was scattered across multiple systems.",
    solution: "Built a RAG-powered analysis agent that ingests documents, creates embeddings, and stores them in a vector database. Users can ask natural language questions and receive accurate answers with source citations. The system continuously updates as new documents are added.",
    impact: "Reduced research time from days to minutes. Team can now query their entire knowledge base instantly. Discovered insights that were previously buried in unread documents. Improved decision-making speed by 10x.",
    techStack: ["n8n", "OpenAI GPT-4 + Embeddings", "Pinecone Vector DB", "Python scripts", "PDF parsers", "LangChain"],
    demoNote: "Interactive demo showing document upload and intelligent Q&A"
  },
  {
    id: 4,
    title: "WhatsApp AI Agent",
    category: "whatsapp",
    description: "24/7 automated customer support via WhatsApp, handling FAQs, orders, and escalations intelligently.",
    tech: ["n8n", "WhatsApp API", "OpenAI", "Supabase"],
    problem: "A growing e-commerce business was receiving 300+ WhatsApp messages daily but could only staff support during business hours. International customers were frustrated by delayed responses, leading to lost sales.",
    solution: "Implemented a WhatsApp AI agent that handles customer inquiries 24/7, answers product questions, tracks orders, processes returns, and escalates complex issues to human agents. The agent maintains conversation context and speaks in the brand's voice.",
    impact: "100% of messages now receive instant responses. Customer satisfaction increased by 50%. Conversion rate from WhatsApp inquiries improved by 35%. Support team freed from repetitive questions, focusing on complex issues only.",
    techStack: ["n8n", "WhatsApp Business API", "OpenAI GPT-4", "Supabase database", "Twilio", "Redis for session management"],
    demoNote: "Live WhatsApp conversation demo showing multi-turn dialogue"
  },
  {
    id: 5,
    title: "Customer Support Agent",
    category: "support",
    description: "Multi-channel AI support system integrating email, chat, and ticketing with smart routing and responses.",
    tech: ["n8n", "OpenAI", "Zendesk", "Intercom"],
    problem: "A SaaS company's support was fragmented across email, chat, and ticketing systems. Agents spent time manually categorizing tickets, customers had to repeat information, and response quality was inconsistent.",
    solution: "Created a unified AI support agent that monitors all channels, automatically categorizes and prioritizes tickets, maintains customer context across platforms, and drafts responses for agent review. The system learns from agent feedback to improve over time.",
    impact: "First response time cut by 70%. Ticket resolution speed increased by 60%. Agent productivity up 3x. Customer satisfaction scores improved from 3.2 to 4.6 out of 5. Reduced support costs by 40%.",
    techStack: ["n8n", "OpenAI GPT-4", "Zendesk API", "Intercom", "Sentiment analysis", "Custom dashboard"],
    demoNote: "Dashboard demo showing ticket flow and AI-generated responses"
  },
  {
    id: 6,
    title: "Content Generator Agent for YouTube",
    category: "content",
    description: "Automated video script generation, thumbnail creation, and metadata optimization for YouTube creators.",
    tech: ["n8n", "OpenAI", "YouTube API", "DALL-E"],
    problem: "A YouTube content creator was spending 10+ hours per video on ideation, scripting, and optimization. Thumbnail design and metadata creation were inconsistent, leading to poor click-through rates.",
    solution: "Built a comprehensive content generation system that analyzes trending topics, generates video scripts with hooks and structure, creates custom thumbnails using AI, and optimizes titles, descriptions, and tags for SEO. The system learns from channel analytics to improve performance.",
    impact: "Content production time reduced from 10 hours to 2 hours per video. Click-through rate improved by 45%. Video SEO rankings increased significantly. Creator now publishes 3x more content with better consistency and quality.",
    techStack: ["n8n", "OpenAI GPT-4", "DALL-E 3", "YouTube Data API", "TubeBuddy integration", "Analytics tracking"],
    demoNote: "Walkthrough showing script generation and thumbnail variants"
  },
  {
    id: 7,
    title: "End-to-End Business Workflow Automation Using n8n",
    category: "workflow",
    description: "Complete business process automation from lead capture to invoicing, integrating 15+ tools seamlessly.",
    tech: ["n8n", "Multiple APIs", "Webhooks", "Databases"],
    problem: "A consulting firm had disconnected tools for CRM, project management, time tracking, invoicing, and reporting. Data was manually entered multiple times, leading to errors and wasted time. No single source of truth existed.",
    solution: "Designed and implemented an end-to-end workflow automation connecting all business systems. Lead capture flows to CRM, opportunities trigger project setup, time entries sync to billing, invoices generate automatically, and dashboards provide real-time insights. Everything runs on n8n with error handling and notifications.",
    impact: "Eliminated 20+ hours of manual data entry per week. Billing accuracy improved to 99.9%. Project visibility increased dramatically. Revenue recognition accelerated by 40%. Team can focus on client work instead of admin tasks.",
    techStack: ["n8n", "HubSpot CRM", "Asana", "QuickBooks", "Slack", "Google Workspace", "Airtable", "Custom webhooks"],
    demoNote: "Architecture diagram and live workflow execution demo"
  }
];
