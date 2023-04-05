const { EmbedBuilder, SlashCommandBuilder, ChatInputCommandInteraction, Client, PermissionFlagsBits } = require("discord.js")

module.exports = {
    data: new SlashCommandBuilder()
        .setName("add-role")
        .setDescription("Add a role to a member")
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles)
        .addUserOption(option => option
            .setName("user")
            .setDescription("Select one User")
            .setRequired(true))
        .addRoleOption(option => option
            .setName("role")
            .setDescription("Select one rôle")
            .setRequired(true)),


    /**
     * 
     * @param {ChatInputCommandInteraction} interaction
     * @param { Client } client 
     */        

    async execute(interaction, client) {

        const { guild, options } = interaction
 
        const role = options.getRole("role")
        const user = options.getUser("user")
        const member = await guild.members.fetch(user.id)

        if (member.roles.cache.has(role.id)) {
            const embed = new EmbedBuilder()
                .setColor("Red")
                .setDescription(`User ${user} already has the role \`${role.name}\`.`)
                .setAuthor({
                    name: interaction.user.tag,
                    iconURL: interaction.user.displayAvatarURL({ dynamic: true })
                })
                .setFooter({ text: `Requested by ${interaction.user.tag}` })
                .setTimestamp()
                await interaction.reply({ embeds: [embed], ephemeral: true })
                return;
        }

        try {
            await interaction.guild.members.cache.get(user.id).roles.add(role)
            const embed = new EmbedBuilder()
                .setColor(role.color)
                .setAuthor({
                    name: interaction.user.tag,
                    iconURL: interaction.user.displayAvatarURL({ dynamic: true })
                })
                .setFooter({ text: `Requested by ${interaction.user.tag}` })
                .setDescription(`Succefully added role \`${role.name}\` to user \`${user.tags}\`.`)
                .setTimestamp()
            await interaction.reply({ embeds: [embed], ephemeral: true })
        } catch (error) {
            console.log(error)
            const embed = new EmbedBuilder()
                .setColor(role.color)
                .setAuthor({
                    name: interaction.user.tag,
                    iconURL: interaction.user.displayAvatarURL({ dynamic: true })
                })
                .setFooter({ text: `Requested by ${interaction.user.tag}` })
                .setTimestamp()
                .setDescription(`Failed to add role \`${role.name}\` to user \`${user.tag}\`.`)
            await interaction.reply({ embeds: [embed], ephemeral: true })
            
        }
    }     

}