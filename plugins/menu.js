const { MessageMedia } = require('whatsapp-web.js');

module.exports = {
    name: 'menu',
    async execute(client, message, args) {

       const text = `
◈══ SYSTEM MENU ══◈

⟡ ADMIN
▫ .add
▫ .kick
▫ .group open
▫ .group close
▫ .link
▫ .antilink
▫ .antiprivado

⟡ DOWNLOADS
▫ .ig
▫ .tiktok
▫ .yt
▫ .music
▫ .pinterest
▫ .wallpaper

⟡ UTILITIES
▫ .sticker
▫ .toimg
▫ .code
▫ .shortlink
▫ .tr
▫ .meteo
▫ .vcl

⟡ GENERAL
▫ .menu

◈══ DEV INFO ══◈
▫ IG : @[Dir Insta]
▫ TT : @[Dir TikTok]
▫ WA : +[Dir Nmra]
`;

        try {

            const imageUrl = 'https://i.postimg.cc/fb0xxm2Q/menu.jpg';

            const media = await MessageMedia.fromUrl(imageUrl);

            await client.sendMessage(message.from, media, { caption: text });

        } catch (err) {
            console.error("🔴 Error sending menu image from URL:", err);
            client.sendMessage(message.from, text);
        }
    }
};
