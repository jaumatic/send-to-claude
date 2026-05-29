const { App } = require('@slack/bolt');
const app = new App({ token: process.env.SLACK_BOT_TOKEN, signingSecret: process.env.SLACK_SIGNING_SECRET });
app.shortcut('send_to_claude', async ({ shortcut, ack, client }) => {
  await ack();
  const ts = shortcut.message.thread_ts || shortcut.message.ts;
  const ch = shortcut.channel.id;
  const result = await client.conversations.replies({ channel: ch, ts: ts, limit: 200 });
  const lines = result.messages.map(m => '[' + (m.username || m.user || 'user') + ']: ' + m.text);
  await client.chat.postEphemeral({ channel: ch, user: shortcut.user.id, text: 'Hilo para Claude:\n```\n' + lines.join('\n') + '\n```' });
});
(async () => { await app.start(process.env.PORT || 3000); console.log('running'); })();
