const { ChatInputCommandInteraction, SlashCommandBuilder, PermissionFlagsBits, Client } = require("discord.js")

module.exports = {
    data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Will respond"),

    /**
     * 
     * @param {ChatInputCommandInteraction} interaction
     * @param {Client} client 
     */
    execute(interaction, client) {
        interaction.reply({ content: `Voici le ping du bot: ${client.ws.ping}`, ephemeral: true })
    }
}