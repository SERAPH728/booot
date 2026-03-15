const axios = require('axios');
module.exports = {
    name: 'testapi',
    async execute(client, message) {
        try {
            const res = await axios.get('https://api.github.com/zen');
            message.reply(`✅ L-bot m-connecti! Message mn GitHub: ${res.data}`);
        } catch (err) {
            message.reply(`❌ L-bot ma-m-connectich b l-internet: ${err.message}`);
        }
    }
};