<template>
  <div class="chat-widget">
    <div class="chat-header">
      <img src="/chatbot.png" alt="HEVA" class="header-logo" />
      <h2><span class="gold">HEVA Fund</span> Assistant</h2>
    </div>

    <div class="chat-messages" ref="messagesContainer">
      <ChatBubble
        v-for="(msg, i) in messages"
        :key="i"
        :message="msg.text"
        :sender="msg.sender"
      />
      <div v-if="loading" class="typing-indicator">
        <span></span><span></span><span></span>
      </div>
    </div>

    <form class="chat-input" @submit.prevent="send">
      <input
        v-model="input"
        type="text"
        placeholder="Ask about HEVA Fund..."
        :disabled="loading"
      />
      <button type="submit" :disabled="!input.trim() || loading">Send</button>
    </form>
  </div>
</template>

<script>
import ChatBubble from './ChatBubble.vue';
import chatService from '../services/ChatService.js';

export default {
  name: 'ChatWidget',
  components: { ChatBubble },
  data() {
    return {
      messages: [],
      input: '',
      loading: false,
    };
  },
  methods: {
    async send() {
      const text = this.input.trim();
      if (!text) return;

      this.messages.push({ text, sender: 'user' });
      this.input = '';
      this.loading = true;
      this.scrollToBottom();

      try {
        const reply = await chatService.sendMessage(text);
        this.messages.push({ text: reply, sender: 'bot' });
      } catch (err) {
        this.messages.push({
          text: 'Sorry, something went wrong. Please try again.',
          sender: 'bot',
        });
      } finally {
        this.loading = false;
        this.scrollToBottom();
      }
    },
    scrollToBottom() {
      this.$nextTick(() => {
        const container = this.$refs.messagesContainer;
        if (container) {
          container.scrollTop = container.scrollHeight;
        }
      });
    },
  },
};
</script>

<style scoped>
.chat-widget {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-width: 600px;
  margin: 0 auto;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
}

.chat-header {
  background: #0e0e0e;
  color: #fff;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-logo {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #fff;
  object-fit: contain;
}

.chat-header h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.gold {
  color: #c4a001;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background: #fafafa;
}

.chat-input {
  display: flex;
  padding: 12px;
  border-top: 1px solid #e2e8f0;
  gap: 8px;
  background: #fff;
}

.chat-input input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
}

.chat-input input:focus {
  border-color: #c4a001;
}

.chat-input button {
  padding: 10px 20px;
  background: #c4a001;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.chat-input button:hover {
  background: #a88a01;
}

.chat-input button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Typing indicator */
.typing-indicator {
  display: flex;
  gap: 4px;
  padding: 10px 16px;
  width: fit-content;
  background: #fff;
  border: 1px solid #e8e0c0;
  border-radius: 16px;
  border-bottom-left-radius: 4px;
}

.typing-indicator span {
  width: 8px;
  height: 8px;
  background: #c4a001;
  border-radius: 50%;
  animation: bounce 1.4s infinite ease-in-out both;
}

.typing-indicator span:nth-child(1) { animation-delay: 0s; }
.typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
.typing-indicator span:nth-child(3) { animation-delay: 0.4s; }

@keyframes bounce {
  0%, 80%, 100% { transform: scale(0.6); }
  40% { transform: scale(1); }
}
</style>
