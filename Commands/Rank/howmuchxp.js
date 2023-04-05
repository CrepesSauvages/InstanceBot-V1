const { ChatInputCommandInteraction, SlashCommandBuilder, Client, EmbedBuilder } = require("discord.js")
const Levels = require("discord.js-leveling")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("howmuchxp")
        .setDescription("See how much xp a level takes to reach")
        .setDMPermission(false)
        .addIntegerOption(option =>
            option
                .setName("level")
                .setDescription("Desired level")
                .setRequired(true)),

    /**
     * 
     * @param {ChatInputCommandInteraction} interaction
     * @param {Client} client 
     */
    async execute(interaction, client) {

        const { options, guildId, user } = interaction;

        const level = options.getInteger("level");

        const xpAmout = Levels.xpFor(level)

        interaction.reply({ embeds: [
            new EmbedBuilder()
                .setColor("Random")
                .setDescription(`You need ${xpAmout} xp to reach level ${level}.`)
                .setTimestamp()
        ], ephemeral: true })

    }
}