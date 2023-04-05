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
  name: "guildCreate",

  /**
   * @param {Client} client
   * @param {Guild} guild
   */
  async execute(guild, client) {
    console.log(
        green("[BOT]"),
        white(`Le bot à été ajouté sur le serveur ${guild.name}, le propriétaire est ${guild.ownerId} `)
    )
  },
};


