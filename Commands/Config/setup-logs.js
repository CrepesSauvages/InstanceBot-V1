const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits, ChannelType } = require("discord.js")
const logSchema = require("../../schemas/logs")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("setup-logs")
        .setDMPermission(false)
        .setDescription("Set up your loggin channel for the audit logs.")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addChannelOption(options => 
            options
            .setName("channel")
            .setDescription("Channel for logging messages")
            .setRequired(false)
        ),

        async execute(interaction) {
            const { channel, guildId, options } = interaction;

            const logChannel = options.getChannel("channel") || channel;
            const embed = new EmbedBuilder();

            logSchema.findOne({ Guild: guildId }, async (err, data) => {
                if (!data) {
                    await logSchema.create({
                        Guild: guildId,
                        Channel: logChannel.id
                    });

                    embed.setDescription("Data was succesfully sent to the database.")
                        .setColor("Green")
                        .setTimestamp();    
                } else if (data) {
                    await logSchema.findOneAndUpdate({
                        Guild: guildId,
                        Channel: logChannel.id
                    });
                    embed.setDescription("Old data was succesfully replaced with the new data.")
                        .setColor("Green")
                        .setTimestamp();
                }

                if (err) {
                    embed.setDescription("Something went wrong. Please contact the developpers")
                        .setColor("Red")
                        .setTimestamp();
                }

                return interaction.reply({ embeds: [embed], ephemeral: true })
            })
        }
}