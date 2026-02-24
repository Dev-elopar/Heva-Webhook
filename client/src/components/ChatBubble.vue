<template>
  <div class="bubble-row" :class="sender">
    <div class="bubble">
      <p>{{ message }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ChatBubble',
  props: {
    message: { type: String, required: true },
    sender: {
      type: String,
      required: true,
      validator: (v) => ['user', 'bot'].includes(v),
    },
  },
};
</script>

<style scoped>
.bubble-row {
  display: flex;
  margin-bottom: 12px;
}

.bubble-row.user {
  justify-content: flex-end;
}

.bubble-row.bot {
  justify-content: flex-start;
}

.bubble {
  max-width: 70%;
  padding: 10px 16px;
  border-radius: 16px;
  line-height: 1.4;
  word-wrap: break-word;
}

.user .bubble {
  background-color: #0e0e0e;
  color: #fff;
  border-bottom-right-radius: 4px;
}

.bot .bubble {
  background-color: #fff;
  color: #1e293b;
  border: 1px solid #e8e0c0;
  border-bottom-left-radius: 4px;
}

.bubble p {
  margin: 0;
}
</style>
