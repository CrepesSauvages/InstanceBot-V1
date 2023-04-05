const {
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionFlagsBits,
} = require("discord.js");
const { Code } = require("../../schemas/codeSchema");

module.exports = {
    ownerOnly: true,
    data: new SlashCommandBuilder()
        .setName("edit-expiry")
        .setDescription("Edit the expiry of a premium code")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addStringOption((option) =>
            option
                .setName("code")
                .setDescription("The code to edit")
                .setRequired(true)
        )
        .addIntegerOption((option) =>
            option
                .setName("days")
                .setDescription("The number of days to add to the expiry date")
                .setRequired(true)
                .addChoices(
                    { name: "1 day", value: 1 },
                    { name: "3 days", value: 3 },
                    { name: "7 days", value: 7 },
                    { name: "14 days", value: 14 },
                    { name: "30 days", value: 30 },
                    { name: "60 days", value: 60 }
                )
        ),

    async execute(interaction) {
        const codeValue = interaction.options.getString("code");
        const daysToAdd = interaction.options.getInteger("days");

        const code = await Code.findOne({ code: codeValue });
        if (!code) {
            const embed = new EmbedBuilder()
                .setColor("Red")
                .setTitle("Edit Expiry Failed")
                .setDescription("The code you entered is invalid. Please try again.");
            await interaction.reply({ embeds: [embed], ephemeral: true });
            return;
        }

        const newExpiry = new Date(code.expiresAt.getTime() + daysToAdd * 86400000);

        await Code.updateOne(
            { code: codeValue },
            { $set: { expiresAt: newExpiry } }
        );

        const embed = new EmbedBuilder()
            .setColor("Green")
            .setTitle("Expiry Edited")
            .setDescription(
                "The expiry date of the code has been successfully edited."
            )
            .addFields(
                { name: "Code", value: `${code.code}`, inline: true },
                {
                    name: "New Expiry",
                    value: `<t:${Math.floor(newExpiry.getTime() / 1000)}:R>`,
                    inline: true,
                }
            )
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true });
    },
};
