const axios = require('axios');

module.exports = {
    name: 'meteo',
    async execute(client, message, args) {
        const mdina = args.join(' ');
        if (!mdina) return message.reply(' Kteb smiyt l mdina: mital .meteo Casablanca');

        // ⚠️ 7et l'API Key dyal OpenWeatherMap blasst had l'code li l'west
        const API_KEY = 'df598c0a4caf373169b411ea42e815cf'; 

        try {
            // Itissal b serveurs dyal OpenWeatherMap
            const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${mdina}&appid=${API_KEY}&units=metric&lang=ar`);
            
            const temp = response.data.main.temp;
            const desc = response.data.weather[0].description;
            const humidity = response.data.main.humidity;
            const feels_like = response.data.main.feels_like;
            
            const text = `🌤️ *7ala d ta9s f ${mdina}:* \n\n` +
                         `🌡️ *L7arara:* ${temp}°C\n` +
                         `🤔 *Kat7ess b:* ${feels_like}°C\n` +
                         `💧 *routouba:* ${humidity}%\n` +
                         `📝 *Lwasf:* ${desc}`;

            message.reply(text);

        } catch (err) {
            // Hna l'bot ghadi igolik fin kayn l'mochkil ila ma-khdmsh
            if (err.response) {
                console.log("🔴 Weather API Error:", err.response.data);
                // Ila kant l'key ba9i ma t-activatch ghadi igolik "Invalid API Key"
                message.reply(`❌ Weather Error: ${err.response.data.message}`);
            } else {
                console.log("🔴 Connection Error:", err.message);
                message.reply('contact admin to fix it.');
            }
        }
    }
};