const { instagramGetUrl } = require("instagram-url-direct");
const { MessageMedia } = require("whatsapp-web.js");

module.exports = {
    name: "ig",
    async execute(client, msg, args) { // Hna rddnaha 'msg' bash t-matchi l-index

        let url = args[0];
        if (!url) return msg.reply("3tini link Instagram!");

        try {
            await msg.reply("⏳ telechargement reel...");

            // N-nadiw l-link
            url = url.split("?")[0];
            const data = await instagramGetUrl(url);

            if (!data || !data.url_list || data.url_list.length === 0) {
                return msg.reply("Link mfih walo.");
            }

            const videoUrl = data.url_list[0];
            const media = await MessageMedia.fromUrl(videoUrl);

            // ✅ Fix: sta3melna 'msg.chatTarget' li fixinah f l-index
            await client.sendMessage(msg.chatTarget, media, {
                caption: "Reel téléchargé!",
                quotedMessageId: msg.id._serialized
            });

            console.log(`✅ Instagram sent to: ${msg.chatTarget}`);

        } catch (err) {
            console.error(" Instagram Error:", err);
            msg.reply(" contact admin to fix it.");
        }
    }
};