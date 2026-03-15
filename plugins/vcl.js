const gTTS = require('gtts');
const path = require('path');
const fs = require('fs');
const { MessageMedia } = require('whatsapp-web.js');

module.exports = {
    name: 'vcl',
    async execute(client, message, args) {
        // 1. Khoud l-ID f l-bedya bash may-t-lefh l-bot
        const chatId = message.id.remote;
        const text = args.join(' ');

        if (!text) return client.sendMessage(chatId, 'Kteb shno bghiti wra .vcl (arabe recommended');

        try {
            const gtts = new gTTS(text, 'ar');
            const tempFile = path.join(__dirname, `../vocal_${Date.now()}.mp3`);

            gtts.save(tempFile, async (err) => {
                if (err) return client.sendMessage(chatId, ' Error f gTTS.');

                const media = MessageMedia.fromFilePath(tempFile);
                
                // ✅ Irsal f chatId nichan
                await client.sendMessage(chatId, media, { 
                    sendAudioAsVoice: true 
                });

                if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
            });
        } catch (e) {
            console.error(e);
        }
    }
};