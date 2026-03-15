const yts = require('yt-search');

module.exports = {
    name: 'yt', // Smiyt l-commande
    async execute(client, message, args) {
        const chatId = message.id.remote;
        const query = args.join(' ');

        // 1. Check wesh l-user kteb shno bgha i-qleb
        if (!query) {
            return client.sendMessage(chatId, 'ktb xbghiti mora .yt wghnjib lk link dialha');
        }

        try {
            await client.sendMessage(chatId, `🔍 *Kan-qleb 3la:* "${query}"...`);

            // 2. N-dirou l-ba7t f YouTube
            const r = await yts(query);
            const videos = r.videos;

            // 3. Check wesh l9ina chi 7aja
            if (!videos || videos.length === 0) {
                return client.sendMessage(chatId, 'mkin walo 3la hdchi');
            }

            // 4. Nakhdu awwel video tl3at f r-recherche
            const video = videos[0];

            // 5. N-9addou l-m3loumat f ktaba m-sttfa
            const replyText = `🎥 *${video.title}*\n\n` +
                              `👤 *Channel:* ${video.author.name}\n` +
                              `⏱️ *Modda:* ${video.timestamp}\n` +
                              `👁️ *Views:* ${video.views}\n\n` +
                              `🔗 *Link:* ${video.url}`;

            // 6. N-siftou l-jawab
            await client.sendMessage(chatId, replyText);

        } catch (error) {
            console.error("🔴 Error f YouTube Search:", error.message);
            client.sendMessage(chatId, 'contact admin to fix it.');
        }
    }
};