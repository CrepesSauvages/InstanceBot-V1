const {
    Client,
    CommandInteraction,
    ChatInputCommandInteraction,
    EmbedBuilder,
    Attachment,
    Guild,
} = require("discord.js");
const { green, white, red } = require("chalk");

module.exports = {
    name: "guildDelete",

    /**
     * @param {Client} client
     * @param {Guild} guild
     */
    async execute(guild, client) {
        console.log(
            red("[BOT]"),
            white(`Le bot à été retiré du serveur ${guild.name}, le propriétaire est ${guild.ownerId} `)
        )
    },
};