const { MessageMedia } = require('whatsapp-web.js');
const axios = require('axios');

module.exports = {
    name: 'wallpaper',
    async execute(client, message, args) {
        const chatId = message.id.remote;
        const query = args.join(' ');

        if (!query) return client.sendMessage(chatId, 'Kteb shno bghiti mora .wallpaper');

        try {
            await client.sendMessage(chatId, `🖼️ *Att* "${query}"...`);

            // 1. Search f Wallhaven (HD Wallpapers)
            const res = await axios.get(`https://wallhaven.cc/api/v1/search?q=${encodeURIComponent(query)}`);
            const wallpapers = res.data.data;

            if (!wallpapers || wallpapers.length === 0) return client.sendMessage(chatId, 'Mal9it walo.');

            // 2. Nakhdu tswira l-wa3ra (High Resolution)
            const wallpaperUrl = wallpapers[0].path;

            // 3. Download media
            const response = await axios.get(wallpaperUrl, { responseType: 'arraybuffer' });
            const base64Image = Buffer.from(response.data, 'binary').toString('base64');
            const media = new MessageMedia('image/jpeg', base64Image, 'wallpaper.jpg');

            await client.sendMessage(chatId, media, {
                caption: `🖥️ *HD Wallpaper:* ${query}\n📏 Resolution: ${wallpapers[0].resolution}`
            });

        } catch (err) {
            console.error("Error f Wallpaper:", err.message);
            client.sendMessage(chatId, 'contact admin to fix it.');
        }
    }
};