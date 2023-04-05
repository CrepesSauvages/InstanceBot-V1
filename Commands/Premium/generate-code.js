const {
    EmbedBuilder,
    PermissionFlagsBits,
    SlashCommandBuilder,
} = require("discord.js");
const { Code } = require("../../schemas/codeSchema");

module.exports = {
    ownerOnly: true,
    data: new SlashCommandBuilder()
        .setName("generate-code")
        .setDescription("Generate a premium code")
        .addStringOption((option) =>
            option
                .setName("length")
                .setDescription("The length of time the code should be valid for")
                .setRequired(true)
                .addChoices(
                    {
                        name: "1 day",
                        value: "daily",
                    },
                    {
                        name: "7 days",
                        value: "weekly",
                    },
                    {
                        name: "30 days",
                        value: "monthly",
                    },
                    {
                        name: "365 days",
                        value: "yearly",
                    }
                )
        ),

    async execute(interaction) {
        const codeLength = interaction.options.getString("length");
        const codeTypes = {
            daily: "daily",
            weekly: "weekly",
            monthly: "monthly",
            yearly: "yearly",
        };
        const codeType = codeLength in codeTypes ? codeLength : "daily";
        const code = Math.random().toString(36).substring(2, 8);
        const newCode = new Code({
            code,
            length: codeType,
        });
        const existingCode = await Code.findOne({ code: code });
        if (existingCode) {
            const embed = new EmbedBuilder()
                .setColor("Red")
                .setTitle("Code Generation Failed")
                .setDescription("The generated code already exists. Please try again.");
            interaction.reply({ embeds: [embed], ephemeral: true });
        } else {
            await newCode
                .save()
                .then(() => {
                    const embed = new EmbedBuilder()
                        .setColor("Green")
                        .setTitle("Code Generated")
                        .setDescription("Your code has been successfully generated.")
                        .addFields(
                            { name: "Code", value: `${code}`, inline: true },
                            { name: "Length", value: `${codeType}`, inline: true }
                        )
                        .setTimestamp();
                    interaction.reply({ embeds: [embed], ephemeral: true });
                })
                .catch((error) => {
                    console.error(error);
                    const embed = new EmbedBuilder()
                        .setColor("Red")
                        .setTitle("Code Generation Failed")
                        .setDescription(
                            "An error occurred while generating the code. Please try again later."
                        );
                    interaction.reply({ embeds: [embed], ephemeral: true });
                });
        }
    },
};
