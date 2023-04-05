const { SlashCommandBuilder, Client, EmbedBuilder, ChatInputCommandInteraction } = require('discord.js')
const { inspect } = require("util")

module.exports = {
    ownerOnly: true,
    data: new SlashCommandBuilder()
        .setName("eval")
        .setDescription("Eval command")
        .setDMPermission(false)
        .addStringOption(option => 
            option
            .setName("string")
            .setDescription("Eval the code")
            .setRequired(true)
            .setAutocomplete(false)),

    /**
     * 
     * @param {ChatInputCommandInteraction} interaction 
     * @param {Client} client 
     * @returns 
     */


    async execute(interaction, client) {


        const code = interaction.options.getString("string")
        if (!code) return interaction.reply("Veuillez entrer un code valide !")

        try {


            const result = await eval(code);
            let output = result;

            if (typeof result !== "string") {

                output = inspect(result)
            }

            if (output.includes(client.token)) return interaction.reply({ content: "Vous ne pouvez pas prendre le token du client !", ephemeral: true})

            const Embed = new EmbedBuilder()
                .setColor("Random")
                .setTitle("Evaluation d'un code !")
                .setDescription(`**Code donné** : \`\`\`js\n${code}\`\`\`\n\n**Code reçu** : \`\`\`js\n${output}\`\`\``)

            interaction.reply({ embeds: [Embed], ephemeral: true })
        } catch (err) {

            console.error(err)
            return interaction.reply({content: "Il y'a une erreur !", ephemeral: true})
        }
    }
}
