/**
 * Antilink Logic - 2026 Version
 * Hada kiy-7mi l-groupe mn l-links dial n-nas li machi admins.
 */

async function handleAntilink(client, message) {
    try {
        if (!message.body) return;

        const chat = await message.getChat();
        if (!chat.isGroup) return; // Khdem ghir f l-groupes

        const body = message.body.toLowerCase();
        const links = /(https?:\/\/[^\s]+|www\.[^\s]+)/g;

        if (links.test(body)) {
            const authorId = message.author || message.from;
            
            // 1. Check wesh l-bot Admin
            const botId = client.info.wid._serialized;
            const botParticipant = chat.participants.find(p => p.id._serialized === botId);
            if (!botParticipant || !botParticipant.isAdmin) return;

            // 2. Check wesh li la7 l-link Admin
            const userParticipant = chat.participants.find(p => p.id._serialized === authorId);
            if (userParticipant && (userParticipant.isAdmin || userParticipant.isSuperAdmin)) {
                return; // Ila admin, msellek
            }

            // 3. L-action (Msa7 w Jri)
            console.log(`🚨 Antilink: T-detecta link mn ${authorId}`);
            await message.delete(true);
            await chat.removeParticipants([authorId]);
            await client.sendMessage(message.from, '🚨 *Antilink Active:* link thyd wthyd m3ah 7ta molah');
            
            return true; // Link t-detecta w t-7yed
        }
    } catch (err) {
        console.error("🔴 Error f lib/antilink.js:", err);
    }
    return false;
}

module.exports = handleAntilink;