const axios = require('axios');
const { MessageMedia } = require('whatsapp-web.js');

module.exports = {
    name: 'pinterest',
    async execute(client, message, args) {

        const query = args.join(" ");
        if (!query) return message.reply("❌ 3tini search. Exemple: .pinterest anime");

        try {

            await message.reply("🔎ATT...");

            const res = await axios.get(`https://api.pexels.com/v1/search?query=${query}&per_page=5`, {
                headers: {
                    Authorization: "qlg1RfBcT7aXiaeUw7zgaWa7KwBKVPrGnRYQGYwyhO8Fhr1UAGqdzmUn"
                }
            });

            const photos = res.data.photos;

            if (!photos.length) {
                return message.reply("Mal9it walo hh.");
            }

            for (let img of photos) {

                const media = await MessageMedia.fromUrl(img.src.large);

                await client.sendMessage(message.from, media, {
                    caption: `📌 Result: ${query}`
                });

            }

        } catch (err) {
            console.log(err);
            message.reply("❌ Error f Pinterest.");
        }
    }
};