const {
    SlashCommandBuilder,
    CommandInteraction,
    PermissionFlagsBits,
    EmbedBuilder
} = require("discord.js");
const sourcebin = require("sourcebin_js");

module.exports = {
    ownerOnly: true,
    data: new SlashCommandBuilder()
        .setName("serverslist")
        .setDescription("Get a servers list")
        .setDMPermission(false),
    /**
     *
     * @param {CommandInteraction} interaction
     */
    async execute(interaction, client) {
        let list = "";
        client.guilds.cache.forEach((guild) => {
            list += `${guild.name} (${guild.id}) | ${guild.memberCount} Members | Owner: ${guild.ownerId}\n`;
        });

        sourcebin
            .create([
                {
                    name: `Code by Crêpes Sauvages#3725 `,
                    content: list,
                    languageId: "js",
                },
            ])
            .then((src) => {
                interaction.reply({ embeds: [
                    new EmbedBuilder()
                        .setDescription(`My Server List ${src.url}`)
                        .setColor("Random")
                    .setTimestamp()
                ],
                ephemeral:true
            });
            });
    },
};