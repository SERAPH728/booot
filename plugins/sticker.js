module.exports = {
    name: 'sticker',
    async execute(client, message, args) {
        // 1. Khoud l-blassa s7i7a fin ghat-sift (Remote ID)
        const chatId = message.id.remote;
        let targetMessage = message;

        const packName = args.length > 0 ? args.join(' ') : "My Pack"; 
        const packAuthor = "seraph"; 

        if (message.hasQuotedMsg) {
            const quotedMsg = await message.getQuotedMessage();
            if (quotedMsg.hasMedia) targetMessage = quotedMsg;
        }

        if (targetMessage.hasMedia) {
            try {
                const media = await targetMessage.downloadMedia();
                
                // ✅ Hna fin t-beddel l-irsal
                await client.sendMessage(chatId, media, { 
                    sendMediaAsSticker: true,
                    stickerName: packName,   
                    stickerAuthor: packAuthor 
                });

            } catch (err) {
                console.error(err);
                client.sendMessage(chatId, ' Mochkil fsticker.');
            }
        } else {
            client.sendMessage(chatId, 'Sift tswira m3a .sticker awla dir "Reply".');
        }
    }
};