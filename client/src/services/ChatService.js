class ChatService {
  async sendMessage(text) {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text }),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      throw new Error(body?.error || 'Request failed');
    }

    const data = await res.json();
    return data.reply;
  }
}

export default new ChatService();
