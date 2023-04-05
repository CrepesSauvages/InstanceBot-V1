const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { Code } = require("../../schemas/codeSchema");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("premium-status")
        .setDescription("Check if a user is a premium user")
        .addUserOption((option) =>
            option
                .setName("user")
                .setDescription("The user to check the premium status of")
                .setRequired(false)
        ),

    async execute(interaction) {
        const userId =
            interaction.options.getUser("user")?.id || interaction.user.id;

        const code = await Code.findOne({ "redeemedBy.id": userId });

        if (!code) {
            const embed = new EmbedBuilder()
                .setColor("Red")
                .setTitle("User Not Premium")
                .setDescription(
                    `The user <@${userId}> is not currently a premium user.`
                );
            await interaction.reply({ embeds: [embed], ephemeral: true });
            return;
        }

        const embed = new EmbedBuilder()
            .setColor("Green")
            .setTitle("User Premium Status")
            .setDescription(`The user <@${userId}> is currently a premium user.`)
            .addFields(
                { name: "Code", value: `${code.code}`, inline: true },
                {
                    name: "Activated On",
                    value: `<t:${Math.floor(code.redeemedOn.getTime() / 1000)}:R>`,
                    inline: true,
                },
                {
                    name: "Expires At",
                    value: `<t:${Math.floor(code.expiresAt.getTime() / 1000)}:R>`,
                    inline: true,
                }
            )
            .setTimestamp();
        await interaction.reply({ embeds: [embed], ephemeral: true });
    },
};
