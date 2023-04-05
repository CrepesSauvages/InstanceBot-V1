const { ChatInputCommandInteraction, SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, Client } = require('discord.js')
const accountSchema = require("../../schemas/account")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("economy-deposit")
        .setDMPermission(false)
        .setDescription("Deposit money from your bank into your wallet")
        .addStringOption((option) => option
            .setName("amount")
            .setDescription("Enter your deposit amount")
            .setRequired(true)),

    /**
     * @param { ChatInputCommandInteraction } interaction
     */

    async execute(interaction) {
        const { options, user, guild } = interaction;

        const Amount = options.getString("amount")

        let Data = await accountSchema.findOne({ Guild: interaction.guild.id, User: user.id }).catch(err => { })
        if (!Data) return interaction.reply({ embeds: [
            new EmbedBuilder()
                .setColor("Red")
                .setDescription("Please create an economy account first.")
        ], ephemeral: true })

        if (Amount.toLowerCase() === "all") {
            if (Data.Wallet === 0) return interaction.reply({ embeds: [
                new EmbedBuilder()
                .setColor("Red")
                    .setDescription("You don't have money in your bank to deposit it into your wallet.")
            ] })

            Data.Bank += Data.Wallet
            Data.Wallet = 0

            await Data.save()

            return interaction.reply({ embeds: [
                new EmbedBuilder()
                .setColor("Green")
                    .setDescription("All your money has been deposited.")
            ], ephemeral: true })
        } else {
            const Converted = Number(Amount)

            if (isNaN(Converted) === true) return interaction.reply({ embeds:[
                new EmbedBuilder()
                    .setColor("Green")
                    .setDescription(`The amount can only be a number or \`all\`!`)
            ] })
            if (Data.Bank < parseInt(Converted) || Converted === Infinity) return interaction.reply({ embeds: [
                new EmbedBuilder()
                    .setColor("Red")
                    .setDescription("You don't have momey in your wallet to deposit it into your bank.")
            ] })

            Data.Bank += parseInt(Converted)
            Data.Wallet -= parseInt(Converted)
            Data.Wallet = Math.abs(Data.Bank)

            await Data.save()

            const embed = new EmbedBuilder()
                .setColor("Yellow")
                .setDescription(`Successfully ${parseInt(Converted)}$ deposited into your wallet.`)

            return interaction.reply({ embeds: [embed] })
        }


    }
}