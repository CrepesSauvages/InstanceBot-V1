const { SlashCommandBuilder, EmbedBuilder, ChatInputCommandInteraction, Client } = require("discord.js");

module.exports = {
data: new SlashCommandBuilder()
    .setName('emojis')
        .setDescription('Displays guilds emojis.')
        .setDMPermission(false),

        /**
         * 
         * @param {ChatInputCommandInteraction} interaction 
         * @param {Client} client 
         */
async execute(interaction, client) {
    const emojislist = interaction.guild.emojis.cache.map((e) => `${e} | \`${e}\``).join("\n") || "This server has no emojis."
    const rolelist = interaction.guild.roles.cache.map((e) => `${e} | \`${e}```).join("\n") || null

    const Response = new EmbedBuilder()
        .setTitle("Emojis")
        .setColor("Random")
        .setDescription(`${emojislist}`)
        .setTimestamp()

    interaction.reply({ embeds: [Response] })
    }
};