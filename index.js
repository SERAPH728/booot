const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const fs = require('fs');
const path = require('path');
const express = require('express');

// 🟢 Import l-Logic mn l-lib
const handleAntilink = require('./lib/antilink');

// Folder settings & paths
const libPath = path.join(__dirname, 'lib');
const settingsPath = path.join(libPath, 'settings.json');
const antiDeletePath = path.join(libPath, 'antidelete.json');
const antiViewOncePath = path.join(libPath, 'antiviewonce.json'); // 👁️ Jdid

if (!fs.existsSync(libPath)) fs.mkdirSync(libPath);
if (!fs.existsSync(settingsPath)) fs.writeFileSync(settingsPath, JSON.stringify({ antiprivado: false }));
if (!fs.existsSync(antiDeletePath)) fs.writeFileSync(antiDeletePath, JSON.stringify({ enabled: false }));
if (!fs.existsSync(antiViewOncePath)) fs.writeFileSync(antiViewOncePath, JSON.stringify({ enabled: false })); // 👁️ Jdid

// ⭐ CONFIGURATION PUPPETEER L-WINDOWS ⭐
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { 
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
        headless: true 
    }
});

client.commands = new Map();

// 📂 Chargement dyal l-plugins
const pluginsPath = path.join(__dirname, 'plugins');
if (!fs.existsSync(pluginsPath)) fs.mkdirSync(pluginsPath);

const commandFiles = fs.readdirSync(pluginsPath).filter(file => file.endsWith('.js'));
for (const file of commandFiles) {
    try {
        const command = require(`./plugins/${file}`);
        if (command.name) {
            client.commands.set(command.name, command);
            console.log(`✅ Loaded plugin: ${command.name}`);
        }
    } catch (e) {
        console.error(`❌ Error loading plugin ${file}:`, e);
    }
}

client.on('qr', (qr) => {
    console.log('⚡ Scan l-QR Code dyalk (Windows):');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('🚀 BOT READY W KHEDDAM F WINDOWS!');
});

// 📥 Handler dyal l-Messages
client.on('message_create', async (msg) => {
    try {
        // --- 1. Logic Anti-Link ---
        const isLinkDeleted = await handleAntilink(client, msg);
        if (isLinkDeleted) return;

        // --- 2. Logic Anti-Privado ---
        const settings = JSON.parse(fs.readFileSync(settingsPath));
        if (settings.antiprivado && !msg.from.includes('@g.us') && !msg.fromMe) {
            const contact = await msg.getContact();
            await msg.reply('⚠️ Mamnou3 l-hadra f Privé! Khdem b l-bot ghir f l-Groups.');
            await contact.block();
            return;
        }

        // --- 👁️ 3. ANTI-VIEWONCE HANDLER 👁️ ---
        if (msg.hasMedia && msg.isViewOnce) {
            const avoConfig = JSON.parse(fs.readFileSync(antiViewOncePath));
            
            // Ki-khdem ghir ila knti cha3lo b .antiviewonce on
            if (avoConfig.enabled) {
                const sender = msg.author || msg.from;
                const ownerNumber = client.info.wid._serialized;

                if (sender !== ownerNumber) {
                    const media = await msg.downloadMedia(); 
                    if (media) {
                        const chat = await msg.getChat();
                        
                        let viewOnceReport = `*👁️ ANTI-VIEWONCE 👁️*\n\n`;
                        viewOnceReport += `*👤 Mn 3nd:* @${sender.split('@')[0]}\n`;
                        if (chat.isGroup) viewOnceReport += `*👥 Group:* ${chat.name}\n`;
                        if (msg.body) viewOnceReport += `*💬 Caption l-asli:* ${msg.body}\n`;

                        await client.sendMessage(ownerNumber, media, { 
                            caption: viewOnceReport,
                            mentions: [sender]
                        });
                    }
                }
            }
        }

        // --- 4. Command Handler (.) ---
        if (msg.body.startsWith('.')) {
            const args = msg.body.slice(1).trim().split(/ +/);
            const commandName = args.shift().toLowerCase();

            if (client.commands.has(commandName)) {
                let target = msg.from.includes('@g.us') ? msg.from : (msg.fromMe ? msg.to : msg.from);
                msg.chatTarget = target;
                await client.commands.get(commandName).execute(client, msg, args);
            }
        }
    } catch (error) {
        console.error('🔴 Error f message_create:', error);
    }
});

// 🗑️ ANTI-DELETE HANDLER
client.on('message_revoke_everyone', async (after, before) => {
    try {
        const config = JSON.parse(fs.readFileSync(antiDeletePath));
        if (!config.enabled || !before) return;

        const sender = before.author || before.from;
        const ownerNumber = client.info.wid._serialized;

        if (sender === ownerNumber) return; 

        const chat = await before.getChat();
        let report = `*🔰 ANTIDELETE REPORT 🔰*\n\n`;
        report += `*👤 Mn 3nd:* @${sender.split('@')[0]}\n`;
        if (chat.isGroup) report += `*👥 Group:* ${chat.name}\n`;
        report += `*🕒 Time:* ${new Date().toLocaleString()}\n`;
        
        if (before.body) report += `\n*💬 L-Message:* ${before.body}`;

        await client.sendMessage(ownerNumber, report, { mentions: [sender] });

        if (before.hasMedia) {
            const media = await before.downloadMedia();
            if (media) await client.sendMessage(ownerNumber, media, { caption: '*⬆️ Media li t-ms7at*' });
        }
    } catch (e) {
        console.error('🔴 Anti-Delete Error:', e);
    }
});

// 🌐 Web Server (Uptime)
const app = express();
app.get('/', (req, res) => res.send('Bot is Online!'));
app.listen(3000, () => console.log('🌍 Web Server running on port 3000'));

client.initialize();