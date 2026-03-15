const yts = require('yt-search');
const youtubedl = require('yt-dlp-exec');
const { MessageMedia } = require('whatsapp-web.js');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

module.exports = {
    name: 'play',
    async execute(client, msg, args) {
        if (!args.length) return msg.reply('❌ Kteb smiyat l-oghnia!');

        try {
            const query = args.join(' ');
            const search = await yts(query);
            const video = search.videos[0];
            if (!video) return msg.reply('❌ Ma-lqitch had l-oghnia.');

            await msg.reply(`⏳ Kan-qadd l-vocal dyal:\n🎵 *${video.title}*`);

            const tempMP3 = path.join(__dirname, `../temp_${Date.now()}.mp3`);
            const tempOGG = path.join(__dirname, `../temp_${Date.now()}.ogg`);

            // 1. Download MP3 using yt-dlp
            await youtubedl(video.url, {
                extractAudio: true,
                audioFormat: 'mp3',
                output: tempMP3,
                noCheckCertificates: true,
                ffmpegLocation: 'C:/ffmpeg/bin/ffmpeg.exe'
            });

            // 2. 🟢 L-QALEB: Convert MP3 to OGG Opus using FFmpeg directly
            // Had l-commande hiyya li katti-khlli l-vocal i-khdem 100%
            const ffmpegCmd = `C:/ffmpeg/bin/ffmpeg.exe -i "${tempMP3}" -c:a libopus -ac 1 -ar 48000 -b:a 32k "${tempOGG}"`;

            exec(ffmpegCmd, async (error) => {
                if (error) {
                    console.error('🔴 FFmpeg Conversion Error:', error);
                    return msg.reply('❌ Error f l-vocal conversion.');
                }

                // 3. Send the converted OGG as voice
                const media = MessageMedia.fromFilePath(tempOGG);
                await client.sendMessage(msg.chatTarget, media, {
                    sendAudioAsVoice: true,
                    quotedMessageId: msg.id._serialized
                });

                // 4. Clean up files
                if (fs.existsSync(tempMP3)) fs.unlinkSync(tempMP3);
                if (fs.existsSync(tempOGG)) fs.unlinkSync(tempOGG);
                console.log('✅ Success: Vocal sent and cleaned up.');
            });

        } catch (err) {
            console.error('🔴 Error:', err.message);
            msg.reply('❌ Mouchkil f t-telechargement.');
        }
    }
};