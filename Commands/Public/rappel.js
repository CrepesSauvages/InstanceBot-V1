const {
    SlashCommandBuilder,
    ChatInputCommandInteraction,
    Client,
    EmbedBuilder,
} = require("discord.js");
const schedule = require("node-schedule");

module.exports = {
    premiumOnly: true,
    data: new SlashCommandBuilder()
        .setName("rappel")
        .setDescription("Set a message reminder")
        .addStringOption((option) => {
            return option
                .setName("message")
                .setDescription("The messaged to be reminded")
                .setRequired(true)
                .setMaxLength(2000)
                .setMinLength(10);
        })
        .addIntegerOption((option) => {
            return option
                .setName("time")
                .setDescription("The time to send the message at. (IN MINUTES)")
                .setRequired(true)
                .setMinValue(1);
        }),

    /**
     *
     * @param {ChatInputCommandInteraction} interaction
     * @param {Client} client
     */
    async execute(interaction, client) {
        const message = interaction.options.getString("message");
        const time = interaction.options.getInteger("time");

        if (time >= 525960 * 1000) {
            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setDescription(
                            "Too much time was inputted, please input something over a year."
                        )
                        .setColor("Red"),
                ],
            });
        }

        const timeMs = time * 60000;

        const date = new Date(new Date().getTime() + timeMs);

        await interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setTitle(`Set reminder for \`${date.toTimeString()}\`!`)
                    .addFields(
                        {
                            name: "⚠️ | Will be sent in",
                            value: `🔁 | ${time} Minute(s)`,
                            inline: true
                        },
                        {
                            name: "🔈| Message",
                            value: `🔁 | \`${message}\``,
                            inline: true
                        }
                    ),
            ],
            ephemeral: true,
        });

        // schedule and send the message.
        schedule.scheduleJob(date, async () => {
            await interaction.member.send({
                embeds: [
                    new EmbedBuilder()
                        .setTitle(`Reminder for: ${date.toTimeString()}!`)
                        .setDescription(
                            `You wanted to remind yourself of: \`${message}\`!`
                        ),
                ],
            });
        });
    },
};