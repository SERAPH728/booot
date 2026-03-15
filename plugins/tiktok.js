const axios = require('axios');
const { MessageMedia } = require('whatsapp-web.js');

module.exports = {
    name: 'tiktok',

    async execute(client, msg, args) { // Hna rddnaha 'msg' bash t-matchi l-index

        const url = args[0];
        if (!url) return msg.reply('????');

        try {
            await msg.reply('⏳att...');

            const res = await axios.get(`https://www.tikwm.com/api/?url=${encodeURIComponent(url)}`);

            if (!res.data || !res.data.data) {
                return msg.reply('t2kd mn link');
            }

            const videoUrl = res.data.data.play;

            // Telechargement dyal l-video l-Buffer
            const response = await axios.get(videoUrl, {
                responseType: 'arraybuffer'
            });

            const media = new MessageMedia(
                'video/mp4',
                Buffer.from(response.data).toString('base64'),
                'tiktok.mp4'
            );

            // ✅ Hna l-fix l-asasi: sta3melna 'msg.chatTarget' blasst 'msg.from'
            await client.sendMessage(
                msg.chatTarget, 
                media, 
                { 
                    caption: '✅ Ha l-video bla watermark!',
                    quotedMessageId: msg.id._serialized // Bash i-dir reply l l-cmd
                }
            );

            console.log(`✅ TikTok video sent to: ${msg.chatTarget}`);

        } catch (err) {
            console.error('🔴 TikTok Plugin Error:', err);
            msg.reply('contact admin to fix it.');
        }
    }
}