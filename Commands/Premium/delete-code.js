const {
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionFlagsBits,
} = require("discord.js");
const { Code } = require("../../schemas/codeSchema");

module.exports = {
    ownerOnly: true,
    data: new SlashCommandBuilder()
        .setName("delete-code")
        .setDescription("Delete a premium code")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addStringOption((option) =>
            option
                .setName("code")
                .setDescription("The premium code to delete")
                .setRequired(true)
        ),

    async execute(interaction) {
        const codeValue = interaction.options.getString("code");

        const code = await Code.findOne({ code: codeValue });

        if (!code) {
            const embed = new EmbedBuilder()
                .setColor("Red")
                .setTitle("Code Deletion Failed")
                .setDescription("The code you entered is invalid. Please try again.");
            await interaction.reply({ embeds: [embed], ephemeral: true });
            return;
        }

        if (code.redeemedBy.username && code.redeemedBy.id) {
            const redeemedUser = `${code.redeemedBy.username} (${code.redeemedBy.id})`;
            const expiresAt = code.expiresAt;

            if (!expiresAt) {
                const embed = new EmbedBuilder()
                    .setColor("Red")
                    .setTitle("Code Deletion Failed")
                    .setDescription(
                        "The code you entered has already been redeemed, but there was an issue retrieving the expiration date."
                    );
                await interaction.reply({ embeds: [embed], ephemeral: true });
                return;
            }

            const embed = new EmbedBuilder()
                .setColor("Red")
                .setTitle("Code Deletion Failed")
                .setDescription("The code you entered has already been redeemed.")
                .addFields(
                    {
                        name: "Redeemed By",
                        value: redeemedUser,
                        inline: true,
                    },
                    { name: "Code", value: `${codeValue}`, inline: true },
                    {
                        name: "Expires At",
                        value: `<t:${Math.floor(expiresAt.getTime() / 1000)}:R>`,
                        inline: false,
                    }
                );
            await interaction.reply({ embeds: [embed], ephemeral: true });
            return;
        }

        await Code.deleteOne({ _id: code._id });

        const embed = new EmbedBuilder()
            .setColor("Green")
            .setTitle("Code Deleted")
            .setDescription("The code has been successfully deleted.");
        await interaction.reply({ embeds: [embed], ephemeral: true });
    },
};
