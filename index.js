const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

// سيرفر ويب بسيط عشان Render يفتكره موقع شغال
app.get('/', (req, res) => res.send('Server is Online!'));
app.listen(3000, () => console.log('Web Server Ready'));

function startBot() {
    const bot = mineflayer.createBot({
        host: 'DIABLORP.aternos.me', // عنوان سيرفرك
        port: 12345,                // البورت بتاعك من أترنوس
        username: 'DEVO_BOT',       // اسم البوت
        version: '1.20.1'           // إصدار السيرفر
    });

    bot.on('spawn', () => {
        console.log('البوت دخل السيرفر!');
        // حركة "النط" كل دقيقة عشان ميتطردش
        setInterval(() => {
            bot.setControlState('jump', true);
            setTimeout(() => bot.setControlState('jump', false), 500);
        }, 60000);
    });

    bot.on('end', () => {
        console.log('البوت فصل.. بيحاول يرجع تاني بعد 10 ثواني');
        setTimeout(startBot, 10000);
    });

    bot.on('error', (err) => console.log('Error:', err));
}

startBot();
