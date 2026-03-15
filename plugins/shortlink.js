const axios = require('axios');

module.exports = {
    name: 'shortlink', // Smiyt l-commande
    async execute(client, message, args) {
        const chatId = message.id.remote;
        const url = args[0];

        // 1. Check wesh l-user siffet link
        if (!url) {
            return client.sendMessage(chatId, 'sift link li bghiti tkhtasr.\nMital: `.shortlink https://www.google.com/search?q=whatsapp+bot`');
        }

        try {
            await client.sendMessage(chatId, '⏳ *att...*');

            // 2. Appel l l-API dyal Is.gd
            const res = await axios.get(`https://is.gd/create.php?format=json&url=${encodeURIComponent(url)}`);
            
            const shortUrl = res.data.shorturl;

            if (!shortUrl) {
                return client.sendMessage(chatId, 'mymknx.');
            }

            // 3. Jawab l-user
            const reply = `✅ *hak* \n\n🔗 ${shortUrl}`;
            
            await client.sendMessage(chatId, reply);

        } catch (error) {
            console.error("🔴 Error f Shortlink:", error.message);
            client.sendMessage(chatId, 'contact admin to fix it.');
        }
    }
};