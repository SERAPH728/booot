const fs = require('fs');
const path = require('path');

module.exports = {
    name: 'antiprivado',
    async execute(client, msg, args) {
        const settingsPath = path.join(__dirname, '../lib/settings.json');
        
        if (!args[0]) return msg.reply('');

        let settings = JSON.parse(fs.readFileSync(settingsPath));

        if (args[0] === 'on') {
            settings.antiprivado = true;
            fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2));
            msg.reply('✅ Anti-Privado on!');
        } else if (args[0] === 'off') {
            settings.antiprivado = false;
            fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2));
            msg.reply('❌ Anti-Privado off');
        }
    }
};