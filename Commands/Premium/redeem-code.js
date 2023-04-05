const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { Code } = require("../../schemas/codeSchema");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("redeem-code")
        .setDescription("Redeem a premium code")
        .addStringOption((option) =>
            option
                .setName("code")
                .setDescription("The premium code to redeem")
                .setRequired(true)
        ),

    async execute(interaction) {
        const userId = interaction.user.id;

        const codeValue = interaction.options.getString("code");

        const code = await Code.findOne({ code: codeValue });

        if (!code) {
            const embed = new EmbedBuilder()
                .setColor("Red")
                .setTitle("Code Redemption Failed")
                .setDescription("The code you entered is invalid. Please try again.");
            await interaction.reply({ embeds: [embed], ephemeral: true });
            return;
        }

        if (code.redeemedBy && code.redeemedBy.id) {
            const embed1 = new EmbedBuilder()
                .setColor("Red")
                .setTitle("Code Redemption Failed")
                .setDescription("The code you entered has already been redeemed.");
            await interaction.reply({ embeds: [embed1], ephemeral: true });
            return;
        }

        const existingCode = await Code.findOne({
            "redeemedBy.id": userId,
        });
        if (existingCode) {
            const embed = new EmbedBuilder()
                .setColor("Red")
                .setTitle("Code Redemption Failed")
                .setDescription(
                    "You have already redeemed a code. You cannot redeem another one."
                );
            await interaction.reply({ embeds: [embed], ephemeral: true });
            return;
        }

        const codeExpiration = new Date();
        const codeLength = code.length;
        const expirationLengths = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365,
        };

        codeExpiration.setDate(
            codeExpiration.getDate() + expirationLengths[codeLength]
        );

        const redeemedUser = {
            id: interaction.user.id,
            username: interaction.user.username,
        };

        const redeemedOn = new Date();

        await Code.updateOne(
            { code: codeValue },
            {
                $set: {
                    redeemedBy: redeemedUser,
                    redeemedOn: redeemedOn,
                    expiresAt: codeExpiration,
                },
            }
        );
        const embed = new EmbedBuilder()
            .setColor("Green")
            .setTitle("Code Redeemed")
            .setDescription("You have successfully redeemed the code.")
            .addFields(
                { name: "Code", value: `${codeValue}`, inline: true },
                { name: "Length", value: `${codeLength}`, inline: true },
                {
                    name: "Expires At",
                    value: `<t:${Math.floor(codeExpiration.getTime() / 1000)}:R>`,
                    inline: true,
                }
            )
            .setTimestamp();
        await interaction.reply({ embeds: [embed], ephemeral: true });
    },
};
