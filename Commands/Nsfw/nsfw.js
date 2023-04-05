const { EmbedBuilder, SlashCommandBuilder, Client, ChatInputCommandInteraction } = require("discord.js");
const { get } = require('axios')


module.exports = {
    premiumOnly: true,
    data: new SlashCommandBuilder()
        .setName("nsfw")
        .setDescription("Get random NSFW anime image")
        .setNSFW(true)
        .addStringOption((option) => option
            .setName("type")
            .setDescription("Choice your type")
            .addChoices(
                { name: "Hass", value: "hass" },
                { name: "4K", value: "4k" },
                { name: "Hentai", value: "hentai" },
                { name: "Boobs", value: "boobs" },
                { name: "Pgif", value: "pgif" },
                { name: "Holo", value: "holo" },
                { name: "Neko", value: "neko" },
                { name: "Ass", value: "ass" },
                { name: "Pussy", value: "pussy" },
                { name: "Thigh", value: "thigh" },
                { name: "Gah", value: "gah" },
                { name: "Hthigh", value: "hthigh" },
                { name: "Coffee", value: "coffee" },
                { name: "Food", value: "food" },
                { name: "Paizuri", value: "paizuri" },
                { name: "Tentacle", value: "tentacle" },
                { name: "Hboobs", value: "hboobs" },
                { name: "Yaoi", value: "yaoi" },
                { name: "Anal", value: "anal" },
                { name: "Hanal", value: "hanal" },
                { name: "GoneWild", value: "gonewild" },
                { name: "Kanna", value: "kanna" },
                { name: "Hkitsune", value: "hkitsune" }
            )
            .setRequired(true)),

    /**
     * 
     * @param {ChatInputCommandInteraction} interaction 
     * @param {guild} guild 
     * @param {Client} client 
     * @returns 
     */
    async execute(interaction, guild, client) {
        const channel = guild.channels.cache.get(interaction.channelId);
        const choice = interaction.options.getString("type")
        await interaction.reply({ content: `🕐 Please wait ` });

        try {
            get(`https://nekobot.xyz/api/image?type=${choice}`)
                .then(res => {
                    const embed = new EmbedBuilder()
                        .setImage(res.data.message);
                    interaction.editReply({ content: ' ', embeds: [embed], ephemeral: true });
                });
        } catch (err) {
            client.logger.error(`Command: '${this.help.name}' has error: ${err.message}.`);
            return interaction.reply({ embeds: [channel.error('misc:ERROR_MESSAGE', { ERROR: err.message }, true)], ephemeral: true });
        }
    },
};