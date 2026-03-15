const axios = require('axios');

module.exports = {
    name: 'code',
    async execute(client, message, args) {
        const chatId = message.id.remote;
        const prompt = args.join(' ');

        if (!prompt) return message.reply('ktb xbghiti mora .code');

        try {
            await client.sendMessage(chatId, '*Wait...* 💻');

            // --- SOURCE: Pollinations AI (Stable 100% w fabor) ---
            // N-zidou "Write code for:" bach l-AI i-fhem blli bghina code machi hdra
            const aiPrompt = `Write code for: ${prompt}`;
            
            const res = await axios.get(`https://text.pollinations.ai/prompt/${encodeURIComponent(aiPrompt)}`);
            
            if (res.data) {
                // L-jawab kiy-ji ktaba nichan (Raw text)
                const replyText = `💻 *AI Coding Assistant*\n\n${res.data}\n\n✨ *Source: Pollinations AI*`;
                return client.sendMessage(chatId, replyText);
            } else {
                throw new Error('Jawab khawi');
            }

        } catch (err) {
            console.error(" AI Error:", err.message);
            message.reply('contact admin to fix it.');
        }
    }
};