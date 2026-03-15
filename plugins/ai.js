const axios = require('axios');

module.exports = {
    name: 'ai',
    async execute(client, msg, args) {
        if (args.length === 0) return;

        const su2al = args.join(' ');

        try {
            const apiKey = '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';

            const response = await axios.post(
                'https://api.groq.com/openai/v1/chat/completions',
                {
                    model: "llama-3.3-70b-versatile",
                    messages: [
                        { 
                            role: "system", 
                            content: `You are a highly intelligent AI assistant chatting on WhatsApp. 
CRITICAL RULES:
1. Language: Answer in Moroccan Darija (Arabizi). If you don't know specific historical or scientific terms in Darija, use French or Standard Arabic terms naturally mixed in.
2. Direct Answers: Answer factual questions accurately and directly. Do NOT give vague, philosophical, or evasive answers.
3. Greetings: ONLY say "Wa 3alaykum salam" if the user EXPLICITLY says "slm", "salam", or "cv". Otherwise, just answer the question directly without any greeting.
4. Tone: Helpful, smart, and concise.

EXAMPLES OF HOW YOU MUST BEHAVE:
User: "chkon rb7 l7rb l3alamia lowla?"
You: "L-7olafa (The Allies), li fihom Fransa, Brtanya, Mirikan w Roussia, homa li rb7ou l-7erb l-3alamiya l-lowla f 1918 ded dowal l-mi7war (b7al Almania w l-Imbratoriya l-3otmaniya)."

User: "slm cv"
You: "Wa 3alaykum salam, hamdoullah bikhir. Kifash nqder n3awnk l-youma?"

User: "chno houwa javascript?"
You: "JavaScript hiya logha d l-barmaja (programming language) li katti-khdem bzaf f l-web bash t-red l-mawaqi3 interactive w m-7erka."`
                        },
                        { 
                            role: "user", 
                            content: su2al 
                        }
                    ],
                    temperature: 0.3 // M-hebtinha bash i-bqa m-logiqui w may-kherbeqch
                },
                {
                    headers: {
                        'Authorization': `Bearer ${apiKey}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            const jawab = response.data.choices[0].message.content;

            await client.sendMessage(msg.chatTarget, jawab, {
                quotedMessageId: msg.id._serialized
            });

        } catch (err) {
            console.error('🔴 AI Error:', err.message);
            msg.reply('❌ Mouchkil f l-AI d-aba.');
        }
    }
};