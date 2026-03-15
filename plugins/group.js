module.exports = {
    name: 'group',
    async execute(client, message, args) {
        const chat = await message.getChat();

        // 1. T2ked wesh hadchi f group
        if (!chat.isGroup) {
            return message.reply('❌ Had l-commande kheddama ghir f l-groupat!');
        }

        // 2. Shkoun sift l-message? (Ila knti nta li kheddam b n-nmra d l-bot, i-3zel l-ID dyalk)
        const authorId = message.fromMe ? client.info.wid._serialized : (message.author || message.from);
        
        // Shkoun houwa l-bot?
        const botId = client.info.wid._serialized;

        let isBotAdmin = false;
        let isUserAdmin = false;

        // 3. N-9elbou f ga3 l-moucharikin bash n-t2kdou mn l-Admins
        for (let participant of chat.participants) {
            if (participant.id._serialized === botId) {
                isBotAdmin = participant.isAdmin || participant.isSuperAdmin;
            }
            if (participant.id._serialized === authorId) {
                isUserAdmin = participant.isAdmin || participant.isSuperAdmin;
            }
        }

        if (!isBotAdmin) {
            return message.reply('❌ L-bot khassu i-koun *Admin* bash i-qder i-sed awla i-7el l-group.');
        }

        if (!isUserAdmin) {
            return message.reply('❌ Ghir l-*Admins* li 3ndhom l-7aq i-khdmo b had l-commande.');
        }

        // 4. L-amr li bgha i-dir l-user
        const action = args[0]?.toLowerCase();

        try {
            if (action === 'sed' || action === 'close') {
                await chat.setMessagesAdminsOnly(true);
                await message.reply('🔒 *Group closed* ');
            } 
            else if (action === 'hel' || action === 'open') {
                await chat.setMessagesAdminsOnly(false);
                await message.reply('🔓 *Group opened* ');
            } 
            else {
                message.reply('');
            }
        } catch (error) {
            console.error("🔴 Error f Group Plugin:", error.message);
            message.reply('Admin required');
        }
    }
};