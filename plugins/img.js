const { MessageMedia } = require('whatsapp-web.js');
const axios = require('axios');

module.exports = {
    name: 'image', 
    async execute(client, message, args) {
        const chatId = message.id.remote;
        const prompt = args.join(' '); 

        // 1. Check wesh l-user kteb ssmia d tswira
        if (!prompt) {
            return client.sendMessage(chatId, 'Kteb shno tswira li bghiti.');
        }

        try {
            await client.sendMessage(chatId, `*knqad lk :* "${prompt}"...\n⏳att`);

            // 2. Pollinations URL (Fabor w bla API Key)
            const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;

            // 3. Telecharger tswira li t-generat
            const response = await axios.get(imageUrl, {
                responseType: 'arraybuffer',
                headers: { 'User-Agent': 'Mozilla/5.0' }
            });

            // 4. Convert l-Base64 bach i-siffetha WhatsApp
            const contentType = response.headers['content-type'];
            const base64Image = Buffer.from(response.data, 'binary').toString('base64');
            const media = new MessageMedia(contentType, base64Image, 'image.jpg');

            // 5. Irsal
            await client.sendMessage(chatId, media, {
                caption: `✅ Hak: *${prompt}*`
            });

        } catch (error) {
            console.error("🔴 Error f Image Gen:", error.message);
            client.sendMessage(chatId, 'Jreb bdel lkelmat.');
        }
    }
};