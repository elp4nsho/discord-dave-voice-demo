import 'dotenv/config';
import { Client, GatewayIntentBits, Events } from 'discord.js';
import { joinVoiceChannel, createAudioPlayer, createAudioResource, StreamType, VoiceConnectionStatus, entersState } from '@discordjs/voice';

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent, GatewayIntentBits.GuildVoiceStates]
});

const player = createAudioPlayer();

client.on(Events.MessageCreate, async (msg) => {
    if (msg.author.bot) return;

    if (msg.content === '!join') {
        const voiceChannel = msg.member?.voice.channel;
        if (!voiceChannel) return msg.reply('Entra a un canal de voz primero.');

        const connection = joinVoiceChannel({
            channelId: voiceChannel.id,
            guildId: voiceChannel.guild.id,
            adapterCreator: voiceChannel.guild.voiceAdapterCreator,
        });

        try {
            await entersState(connection, VoiceConnectionStatus.Ready, 20_000);
            
            // Link de audio (Nextcloud, MP3, Radio, etc.)
            const url = process.env.AUDIO_URL || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
            const resource = createAudioResource(url, { inputType: StreamType.Arbitrary });
            
            player.play(resource);
            connection.subscribe(player);

            msg.reply('Reproduciendo audio (DAVE Handshake OK 🔒)');
        } catch (e) {
            console.error(e);
            msg.reply('Error al conectar. ¿Tienes Node 22.12.0+?');
        }
    }
});

client.once(Events.ClientReady, (c) => console.log(`Iniciado como ${c.user.tag}`));
client.login(process.env.DISCORD_TOKEN);
