const { ChatInputCommandInteraction, SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, Client } = require('discord.js')
const accountSchema = require("../../schemas/account")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("economy-remove")
        .setDMPermission(false)
        .setDescription("Remove money to someone in the economy system")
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

        let Data = await accountSchema.findOne({ Guild: interaction.guild.id, User: Member.id }).catch(err => { })
        if (!Data) return interaction.reply({ embeds: [
            new EmbedBuilder()
                .setColor("Red")
                .setDescription("The user no economy account")
        ], ephemeral: true })

        const MoneyReceiver = await accountSchema.findOne({
            Guild: interaction.guild.id,
            User: Member.id
        })

        if(MoneyReceiver.Wallet < amout) return interaction.reply({ embeds: [
            new EmbedBuilder()
                .setColor("Red")
                .setDescription("There user does not have enought money")
        ], ephemeral:true })

        const dataReceived = await accountSchema.findOne({
            Guild: interaction.guild.id,
            User: Member.id
        })
        dataReceived.Wallet -= amout
        dataReceived.save()

        interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setColor("Green")
                    .setDescription(`You've removed ${amout}$ to ${Member}`)
            ], ephemeral: true
        })
    }
}