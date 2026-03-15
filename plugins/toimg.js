module.exports = {
    name: 'toimg',
    async execute(client, message, args) {
        const chatId = message.id.remote;

        // 1. Check wesh derti "Reply" l chi sticker
        if (message.hasQuotedMsg) {
            const quotedMsg = await message.getQuotedMessage();

            // 2. Check wesh dak l-message fih media w wesh houwa sticker
            if (quotedMsg.hasMedia && quotedMsg.type === 'sticker') {
                try {
                    client.sendMessage(chatId, '⏳att');

                    // 3. Telecharger l-sticker
                    const media = await quotedMsg.downloadMedia();

                    // 4. Sifto b7al tswira 3adiya (mach sticker)
                    await client.sendMessage(chatId, media, {
                        caption: '✅hak!'
                    });

                } catch (err) {
                    console.error("🔴 Error f .toimage:", err);
                    client.sendMessage(chatId, 'mbghitx');
                }
            } else {
                client.sendMessage(chatId, ' Dir "Reply" l chi *Sticker* (machi tswira) b .image');
            }
        } else {
            client.sendMessage(chatId, ' Dir "Reply" l sticker b .image bash n7wwlu lphoto.');
        }
    }
};