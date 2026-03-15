module.exports = {
    name: 'link',
    async execute(client, message, args) {
        const chat = await message.getChat();
        if (!chat.isGroup) return message.reply('Had commande ghir f les groupes.');
        
        try {
            const code = await chat.getInviteCode();
            message.reply(`🔗 Lien: https://chat.whatsapp.com/${code}`);
        } catch (err) {
            message.reply('L\'bot khasso ikon *Admin*.');
        }
    }
};