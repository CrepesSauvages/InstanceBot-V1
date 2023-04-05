const { ChatInputCommandInteraction, SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, Client } = require('discord.js')
const accountSchema = require("../../schemas/account")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("economy-pay")
        .setDMPermission(false)
        .setDescription("Pay someone money in the economy system")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addUserOption(option =>
            option
                .setName("user")
                .setDescription("select user")
                .setRequired(true)
        )
        .addNumberOption(option =>
            option
                .setName("amount")
                .setDescription("The amount wich the user should receive")
                .setRequired(true)
        ),

    /**
     * @param { ChatInputCommandInteraction } interaction
     */

    async execute(interaction) {
        const { options, user, guild } = interaction;

        const Member = options.getUser("user")
        let amout = options.getNumber("amount")
        const sender = user

        let data = await accountSchema.findOne({ Guild: interaction.guild.id, User: Member.id }).catch(err => { })
        if (!data) return interaction.reply({ embeds: [
            new EmbedBuilder()
                .setColor("Red")
                .setDescription("Please create an economy account first")
        ], ephemeral: true })

        let Data = await accountSchema.findOne({ Guild: interaction.guild.id, User: Member.id }).catch(err => { })
        if (!Data) return interaction.reply({ embeds: [
            new EmbedBuilder()
                .setColor("Red")
                .setDescription("The user no economy account")
        ], ephemeral: true })

        const Sender = await accountSchema.findOne({
            Guild: interaction.guild.id,
            User: Member.id
        })

        const MoneyReceiver = await accountSchema.findOne({
            Guild: interaction.guild.id,
            User: Member.id
        })

        if (MoneyReceiver.Wallet < amout) return interaction.reply({ embeds: [
            new EmbedBuilder()
                .setColor("Red")
                .setDescription("There user does not have enought money")
        ], ephemeral: true })

        if(Sender.Wallet < amout) {
            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                    .setColor("Red")
                    .setDescription(`You don't have enough money. \nYou have: ${Sender.Wallet} \nAmount: ${amout}`)
                ], ephemeral: true
            })
        }

        if (sender === Member) {
            return interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setColor("Red")
                        .setDescription(`You can't send money to yourself.`)
                ], ephemeral: true
            })
        }

        const dataSend = await accountSchema.findOne({
            Guild: interaction.guild.id,
            User: sender.id
        })
        dataSend.Wallet -= amout
        dataSend.save()

        const dataReceived = await accountSchema.findOne({
            Guild: interaction.guild.id,
            User: Member.id
        })
        dataReceived.Wallet += amout
        dataReceived.save()

        interaction.reply({ embeds: [
            new EmbedBuilder()
            .setColor("Green")
            .setDescription(`You've sended ${amout} to ${Member}`)
        ], ephemeral: true })
    }
}