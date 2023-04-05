const { ChatInputCommandInteraction, SlashCommandBuilder, Client, EmbedBuilder, PermissionFlagsBits } = require("discord.js")
const Levels = require("discord.js-leveling")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("level")
        .setDescription("Adjust a user's level.")
        .setDMPermission(false)
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addSubcommand(subcommand =>
            subcommand
                .setName("add")
                .setDescription("Add xp to a level.")
                .addUserOption(option =>
                    option
                        .setName("target")
                        .setDescription("Select a user.")
                        .setRequired(true)
                )
                .addIntegerOption(option =>
                    option
                        .setName("amount")
                        .setDescription("Amount of level.")
                        .setMinValue(0)
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName("remove")
                .setDescription("remove xp from a level.")
                .addUserOption(option =>
                    option
                        .setName("target")
                        .setDescription("Select a user.")
                        .setRequired(true)
                )
                .addIntegerOption(option =>
                    option
                        .setName("amount")
                        .setDescription("Amount of level.")
                        .setMinValue(0)
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName("set")
                .setDescription("Set a user's level.")
                .addUserOption(option =>
                    option
                        .setName("target")
                        .setDescription("Select a user.")
                        .setRequired(true)
                )
                .addIntegerOption(option =>
                    option
                        .setName("amount")
                        .setDescription("Amount of level.")
                        .setMinValue(0)
                        .setRequired(true)
                )
        ),

    /**
     * 
     * @param {ChatInputCommandInteraction} interaction
     * @param {Client} client 
     */
    async execute(interaction, client) {

        const { options, guildId } = interaction;

        const sub = options.getSubcommand();
        const target = options.getUser("target");
        const amount = options.getInteger("amount");
        const embed = new EmbedBuilder();

        try {
            switch (sub) {
                case "add":
                    await Levels.appendLevel(target.id, guildId, amount);
                    embed.setDescription(`Added ${amount} level to ${target}.`).setColor("Green").setTimestamp();
                    break;
                case "remove":
                    await Levels.subtractLevel(target.id, guildId, amount);
                    embed.setDescription(`Removed ${amount} level from ${target}.`).setColor("Red").setTimestamp();
                    break;
                case "set":
                    await Levels.setLevel(target.id, guildId, amount);
                    embed.setDescription(`Set ${target} level to ${amount}.`).setColor("White").setTimestamp();
                    break;
            }
        } catch (err) {
            console.log(err)
        }

        interaction.reply({ embeds: [embed], ephemeral: true });
    }
}