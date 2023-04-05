const chalk = require("chalk");
const {
  Client,
  CommandInteraction,
  ChatInputCommandInteraction,
  EmbedBuilder,
  Attachment,
  GuildMember,
} = require("discord.js");
const { default: mongoose } = require("mongoose");
const joinSchema = require("../../schemas/joinSchema");

module.exports = {
  name: "guildMemberAdd",

  /**
   * @param {Client} client
   * @param {ChatInputCommandInteraction} interaction
   */
  async execute(interaction, client) {
    const { user } = interaction;
    const joinChannel = await joinSchema.findOne({
      guildId: interaction.guild.id,
    });

    if(joinChannel.messageEnable === true) {

      if(!joinChannel.channelId) {
        await interaction.reply({
          embeds: [
            new EmbedBuilder()
              .setColor("Red")
              .setDescription('<:no:1008052759997718608> Vous n\'avez pas encore défini de chaîne de message bienvenue!')
              .addFields({
                name: "Comment configurer une chaîne de bienvenue:",
                value: "1️⃣ > Do \`/Channel de bienvenue Activer\`\n2️⃣ > Do \`/Ensemble de Channel de bienvenue <channel>\`"
              })
          ]
        })
      }

      client.channels.cache.get(joinChannel.channelId).send({
        embeds: [
          new EmbedBuilder()
            .setTitle(`New Member Join!`)
            .setDescription(`Bienvenue <@${user.id}> to ${interaction.guild.name}! Nous esperons que vous aimez votre sejour!`)
            .addFields(
              {
                name: "Account Created",
                value: `<t:${parseInt(user.createdTimestamp / 1000)}:R>`,
                inline: true,
              },
              {
                name: "Member Count",
                value: `${interaction.guild.memberCount} members`,
                inline: true,
              }
            )
            .setColor("#00ff00")
            
            .setTimestamp()
        ],
      }).catch((err) => {
        console.log(err);
      });
    }
  },
};
