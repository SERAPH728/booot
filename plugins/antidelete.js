const fs = require('fs');
const path = require('path');

// Config file fin ghadi n-stokkiw wach Antidelete cha3l wla tafi
const configPath = path.join(__dirname, '../lib/antidelete.json');

// Ila makanch l-fichier, n-creewh w n-tfiwh f l-bdaya
if (!fs.existsSync(configPath)) {
    fs.writeFileSync(configPath, JSON.stringify({ enabled: false }));
}

module.exports = {
    name: 'antidelete',
    async execute(client, msg, args) {
        // T2ked blli ghir moul l-bot (Nta) li y9der y-khdem had l-commande
        if (!msg.fromMe) {
            return msg.reply('❌ *Hada l-amr khass ghir b moul l-bot.*');
        }

        let config = JSON.parse(fs.readFileSync(configPath));
        const action = args[0]?.toLowerCase();

        if (!action) {
            return msg.reply(`*🔰 ANTIDELETE SETUP 🔰*\n\nStatus: ${config.enabled ? '✅ Cha3l' : '❌ Tafi'}\n\nKteb:\n*.antidelete on* - Bach t-ch3lo\n*.antidelete off* - Bach t-tffih`);
        }

        if (action === 'on') {
            config.enabled = true;
            fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
            msg.reply('✅ *Antidelete khddam dba!* Ay message ghadi i-t-mse7 ghadi i-wselk l-Privé.');
        } else if (action === 'off') {
            config.enabled = false;
            fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
            msg.reply('❌ *Antidelete t-tfa!*');
        } else {
            msg.reply('❌ *Kteb on wla off.*');
        }
    }
};