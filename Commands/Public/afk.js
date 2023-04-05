const { CommandInteraction, Client, EmbedBuilder, SlashCommandBuilder } = require('discord.js')
const afkSchema = require("../../schemas/afkSchema")

module.exports = {
    ownerOnly: true,
    data: new SlashCommandBuilder()
        .setName("afk")
        .setDescription("Set afk")
        .setDMPermission(false),
    /**
     * @param {Client} client
     * @param {CommandInteraction} interaction
     */
    async execute(interaction, client) {
        const { guildId, user, createdTimestamp, options } = interaction;
        
        await afkSchema.findOne({ Guild: guildId, UserID: user.id }, async (err, data) => {
            try {
                if (!data) {
                    await afkSchema.create({
                        Guild: guildId,
                        UserID: user.id,
                        Afk: true
                    });
                } else if (data.Afk) {
                    data.Afk = false;
                    data.save();
                    return interaction.reply({ embeds: [
                        new EmbedBuilder()
                        .setColor("Red")
                        .setDescription("You are **not** afk anymore.")
                        .setTimestamp(),
                    ], ephemeral: true })
                } else {
                    data.Afk = true;
                    data.save();
                }
                return interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setColor("Green")
                            .setDescription("You are now afk.")
                            .setTimestamp(),
                    ], ephemeral: true
                })
            } catch (e) {
                console.log(e)
            }
        }).clone(); 
        
    }
}