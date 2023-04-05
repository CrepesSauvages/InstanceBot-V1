const { ChatInputCommandInteraction, SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, Client } = require('discord.js')
const accountSchema = require("../../schemas/account")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("economy")
        .setDMPermission(false)
        .setDescription("Create, delete, or check your economy account/balance")
        .addStringOption((option) => option
            .setName("options")
            .setDescription("Choose an option")
            .setRequired(true)
            .addChoices(
                { name: "Create", value: "create" },
                { name: "Delete", value: "delete" },
                { name: "Balance", value: "balance" },
            )),

    /**
     * @param { ChatInputCommandInteraction } interaction
     */

    async execute(interaction) {
        const { options, user, guild } = interaction;

        let Data = await accountSchema.findOne({ Guild: interaction.guild.id, User: user.id }).catch(err => {  })

        switch(options.getString("options")) {
            case "create": {
                if (Data) return interaction.reply({ content: "You already have an economy account", ephemeral: true })

                Data = new accountSchema({
                    Guild: interaction.guild.id,
                    User: user.id,
                    Bank: 0,
                    Wallet: 1000 // Quand le compte est crée
                })

                await Data.save()

                interaction.reply({ content: `Your account has been succesfully created! You've got ${Data.Wallet} at your wallet` })
            }
            break;
            case "balance": {
                if (!Data) return interaction.reply({ content: "Please create an economy first", ephemeral:true })

                const embed = new EmbedBuilder()
                    .setTitle("Economy Account Balance")
                    .setColor("Yellow")
                    .setDescription(`**Bank** ${Data.Bank}\n**Wallet** ${Data.Wallet}\n**Total** ${Data.Bank + Data.Wallet}`)

                await interaction.reply({ embeds: [embed] })    
            }
            break;

            case "delete": {
                if (!Data) return interaction.reply({ content: "Please create an economy account first.", ephemeral: true })

                await Data.delete()

                interaction.reply({ content: `Your economy account for this server has been deleted.`, })
            }
            break;
        }
    }
}