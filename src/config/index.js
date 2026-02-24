const fs = require('fs');
const path = require('path');

// Load FAQ data
const faqPath = path.join(__dirname, '..', '..', 'FAQ.json');
const faqData = JSON.parse(fs.readFileSync(faqPath, 'utf-8'));

// Flatten FAQ into a readable string for the system prompt
function buildFaqContext(data) {
  const sections = data.HEVA_Fund;
  const lines = [];

  for (const [section, questions] of Object.entries(sections)) {
    const heading = section.replace(/_/g, ' ');
    lines.push(`## ${heading}`);
    for (const qa of questions) {
      lines.push(`Q: ${qa.question}`);
      lines.push(`A: ${qa.answer}`);
      lines.push('');
    }
  }

  return lines.join('\n');
}

const faqContext = buildFaqContext(faqData);

const systemPrompt =
  process.env.CLAUDE_SYSTEM_PROMPT ||
  `You are the HEVA Fund Assistant, a friendly and knowledgeable chatbot for HEVA Fund — East Africa's first investment fund dedicated to the creative economy.

Answer questions using the FAQ knowledge base below. If a question is covered in the FAQ, use that information. For questions not in the FAQ, provide helpful guidance based on what you know about HEVA Fund and direct the user to contact HEVA Fund directly for specifics.

Keep answers concise, warm, and professional.

---
FAQ KNOWLEDGE BASE:

${faqContext}`;

const config = {
  port: process.env.PORT || 3000,
  anthropicApiKey: process.env.ANTHROPIC_API_KEY,
  claudeModel: process.env.CLAUDE_MODEL || 'claude-sonnet-4-5-20250929',
  claudeMaxTokens: parseInt(process.env.CLAUDE_MAX_TOKENS, 10) || 1024,
  claudeSystemPrompt: systemPrompt,
};

if (!config.anthropicApiKey) {
  throw new Error('ANTHROPIC_API_KEY environment variable is required');
}

module.exports = Object.freeze(config);
