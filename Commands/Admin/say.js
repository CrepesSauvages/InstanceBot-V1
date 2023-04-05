const {
    ChatInputCommandInteraction,
    SlashCommandBuilder,
    EmbedBuilder,
    PermissionFlagsBits
} = require("discord.js");
module.exports = {
    data: new SlashCommandBuilder()
        .setName("say")
        .setDescription("Says the message you provide")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addStringOption((options) =>
            options
                .setName("message")
                .setDescription("Provide a message to say")
                .setMinLength(1)
                .setMaxLength(512)
                .setRequired(true)
        )
        .addStringOption(
            (options) =>
                options
                    .setName("type")
                    .setDescription("Type of the message you want to say")
                    .addChoices(
                        { name: "Text", value: "t" },
                        { name: "Embed", value: "e" },
                        { name: "Text - Ephemeral", value: "te" },
                        { name: "Embed - Ephemeral", value: "ee" }
                    ).setRequired(true)
        ),
    /**
     *
     * @param { ChatInputCommandInteraction } interaction
     */
    async execute(interaction) {
        const { options, user } = interaction;
        let message = options.getString("message");
        let type = options.getString("type");
        switch (type) {
            case "t":
                interaction.reply({ content: `${message}\n**Requested by ${user.tag}**` });
                break;
            case "e":
                const Embed = new EmbedBuilder()
                    .setColor("Random")
                    .setTitle("Say!")
                    .setDescription(`${message}`)
                    .setFooter({ text: `Requested by ${user.tag} ` })
                    .setTimestamp();
                interaction.reply({ embeds: [Embed] });
                break;
            case "te":
                interaction.reply({ content: `${message}`, ephemeral: true });
                break;
            case "ee":
                const Embed1 = new EmbedBuilder()
                    .setColor("Random")
                    .setTitle("Say!")
                    .setDescription(`${message}`)
                    .setTimestamp();
                interaction.reply({ embeds: [Embed1], ephemeral: true });
                break;
        }
    },
};
