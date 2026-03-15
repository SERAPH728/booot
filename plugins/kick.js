module.exports = {
    name: 'kick',
    async execute(client, message, args) {
        const chat = await message.getChat();
        if (!chat.isGroup) return message.reply('Had commande ghir f les groupes.');
        
        const mentions = await message.getMentions();
        if (mentions.length === 0) return message.reply('Dir "@" w taggi l\'wa7d li bghiti tkhrj.');

        try {
            await chat.removeParticipants(mentions.map(m => m.id._serialized));
            message.reply('khreej!');
        } catch (err) {
            message.reply('T2ked anani *Admin*.');
        }
    }
};