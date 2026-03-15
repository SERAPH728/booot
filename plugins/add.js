module.exports = {
    name: 'add',
    async execute(client, message, args) {
        const chat = await message.getChat();
        if (!chat.isGroup) return message.reply('Had commande ghir f les groupes.');
        
        if (!args[0]) return message.reply('Kteb nmera: mital .add 212600000000');
        
        try {
            let nmera = args[0].replace(/[^0-9]/g, '') + '@c.us'; 
            await chat.addParticipants([nmera]);
            message.reply('✅ Dkhl!');
        } catch (err) {
            message.reply('Nmra ghalta wla lbot mashi admin.');
        }
    }
};