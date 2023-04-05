const { ButtonInteraction, Client, EmbedBuilder } = require("discord.js");
const DB = require("../../schemas/giveaway/GiveawayDB");

module.exports = {
    name: "interactionCreate",
    /**
     * @param {ButtonInteraction} interaction
     * @param {Client} client
     */
    async execute(interaction, client) {
        if (!interaction.isButton()) return;
        if (interaction.customId !== "giveaway-join") return;

        const embed = new EmbedBuilder();
        const data = await DB.findOne({
            GuildID: interaction.guild.id,
            ChannelID: interaction.channel.id,
            MessageID: interaction.message.id
        });

        if (!data) {
            embed
                .setColor("Red")
                .setDescription("Il n'y a pas de données dans la base de données");
            return interaction.reply({ embeds: [embed], ephemeral: true });
        }

        if (data.Entered.includes(interaction.user.id)) {
            embed
                .setColor("Red")
                .setDescription("Vous avez déjà rejoint le giveaway");
            return interaction.reply({ embeds: [embed], ephemeral: true });
        }

        if (data.Paused === true) {
            embed
                .setColor("Red")
                .setDescription("Le giveaway est en pause");
            return interaction.reply({ embeds: [embed], ephemeral: true });
        }

        if (data.Ended === true) {
            embed
                .setColor("Red")
                .setDescription("Le giveaway est fini");
            return interaction.reply({ embeds: [embed], ephemeral: true });
        }

        await DB.findOneAndUpdate({
            GuildID: interaction.guild.id,
            ChannelID: interaction.channel.id,
            MessageID: interaction.message.id
        }, {
            $push: { Entered: interaction.user.id }
        }).then(() => {
            embed
                .setColor("Green")
                .setDescription("Vous avez rejoint le giveaway");
            return interaction.reply({ embeds: [embed], ephemeral: true });
        });
    }
};