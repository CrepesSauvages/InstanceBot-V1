const { CommandInteraction, EmbedBuilder } = require("discord.js");
const { isUserPremium } = require("../../Handlers/premium");

module.exports = {
  name: "interactionCreate",

  async execute(interaction, client) {
    if (!interaction.isCommand()) return;

    const command = client.commands.get(interaction.commandName);

    if (!command) {
      return interaction.reply({
        content: "Outdated command",
        ephemeral: true,
      });
    }
    if (interaction.isButton()) {
      const Button = client.buttons.get(interaction.customId);
      if (!Button) return;
      try {
        Button.execute(interaction, client);
      } catch (error) {
        console.log(error);
        interaction.reply({ content: 'Something went wrong while executing this interaction.', ephemeral: true }).catch(error => { return });
      }}

    const isPremium = await isUserPremium(interaction.user.id);
    //console.log(isPremium); //Print la commande si elle est isPremium

    if (command.premiumOnly && !isPremium) {
      return interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor("Red")
            .setDescription(
              `Sorry, this command is only available to premium users.`
            )
            .setTimestamp(),
        ],
        ephemeral: true,
      });
    }

    if (command.ownerOnly && interaction.user.id !== "562667788645171201") {
      return interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor("Red")
            .setDescription(
              `Sorry, this command is only available to the bot owner.`
            )
            .setTimestamp(),
        ],
        ephemeral: true,
      });
    }

    try {
      await command.execute(interaction, client);
    } catch (error) {
      console.error(error);
      await interaction.reply({
        embeds: [ 
          new EmbedBuilder()
            .setColor("Red")
            .setDescription("There was an error while executing this command!")
            .setTimestamp()
         ],
        ephemeral: true,
      });
    }
  },
};
