const translate = require('google-translate-api-x');

module.exports = {
    name: 'tr', // Smiyt l-commande hiya .tr (bash t-koun sahla f l-ktaba)
    async execute(client, message, args) {
        const chatId = message.id.remote;

        let targetLang = args[0]; // L-lugha li bghina n-tarjmou liha (mital: ar, fr, en)
        let textToTranslate = "";

        // 1. Check wesh l-user dar "Reply" l chi message
        if (message.hasQuotedMsg) {
            const quotedMsg = await message.getQuotedMessage();
            textToTranslate = quotedMsg.body; // Kan-akhdu l-hadra mn l-message li m-reployi
            
            if (!targetLang) {
                return client.sendMessage(chatId, 'ktb khtisar d logha: `.tr ar` awla `.tr fr`');
            }
        } else {
            // 2. Ila ma-darsh reply, kan-akhdu l-hadra li kteb wra l-lugha
            textToTranslate = args.slice(1).join(' ');
            
            if (!targetLang || !textToTranslate) {
                return client.sendMessage(chatId, 'contact admin for help');
            }
        }

        try {
            // 3. Kan-tarjmou l-hadra
            const res = await translate(textToTranslate, { to: targetLang });
            
            // 4. Kan-9addou l-jawab
            const replyText = `🌐 *Traduction (${res.from.language.iso} ➡️ ${targetLang}):*\n\n${res.text}`;
            
            await client.sendMessage(chatId, replyText);

        } catch (err) {
            console.error("Error f Translate:", err.message);
            client.sendMessage(chatId, 't2kd mn khtisar logha wx s7i7');
        }
    }
};