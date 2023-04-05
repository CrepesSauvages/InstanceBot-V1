const { ChatInputCommandInteraction, SlashCommandBuilder, PermissionFlagsBits, Client, EmbedBuilder } = require("discord.js")

const { loadCommands } = require("../../Handlers/commandHandler");
const { loadEvent } = require("../../Handlers/eventHandler");

module.exports = {
    ownerOnly: true,
    data: new SlashCommandBuilder()
        .setName("reload")
        .setDescription("Reload your commands/events")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addSubcommand((options) => options
            .setName("events")
            .setDescription("Reload your events"))
        .addSubcommand((options) => options
            .setName("commands")
            .setDescription("Reload your commands")),


    /**
     * 
     * @param {ChatInputCommandInteraction} interaction 
     * @param {Client} client 
     */
    execute(interaction, client) {
        const subCommand = interaction.options.getSubcommand();

        switch (subCommand) {
            case "events": {
                loadEvent(client);
                interaction.reply({ embeds: [
                    new EmbedBuilder()
                        .setColor("Green")
                        .setTitle("**RELOAD**")
                        .setDescription("The bot to reload Events successfully")
                        .setTimestamp()
                ], ephemeral: true });
            }
                break;
            case "commands": {
                loadCommands(client);
                interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor("Green")
                            .setTitle("**RELOAD**")
                            .setDescription("The bot to reload Commands successfully")
                            .setTimestamp()
                    ], ephemeral: true
                });

            }
                break;
        }

    }
}