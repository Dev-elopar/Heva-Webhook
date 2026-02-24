const config = {
  port: process.env.PORT || 3000,
  anthropicApiKey: process.env.ANTHROPIC_API_KEY,
  claudeModel: process.env.CLAUDE_MODEL || 'claude-sonnet-4-5-20250929',
  claudeMaxTokens: parseInt(process.env.CLAUDE_MAX_TOKENS, 10) || 1024,
  claudeSystemPrompt:
    process.env.CLAUDE_SYSTEM_PROMPT ||
    'You are a helpful assistant for HEVA Fund.',
};

if (!config.anthropicApiKey) {
  throw new Error('ANTHROPIC_API_KEY environment variable is required');
}

module.exports = Object.freeze(config);
