//const { Message, EmbedBuilder } = require('discord.js')
//const afkSchema = require("../../schemas/afkSchema")

//module.exports = {
   // name: "messageCreate",
   // once: false,
    /**
     * @param {Message} message
     */
 //   async execute(message) {
   //     if (message.author.bot || !message.guild) return;

//        afkSchema.findOne({ Guild: message.guild.id, UserID: message.author.id }, async (err, data) => {
  //          if (data.Afk) {
   //             data.Afk = false;
   //             data.save();
  //          }
    //        return;
   //     });

     //   const taggedMembers = message.mentions.users.map(msg = msg.id)

    //    const response = new EmbedBuilder()
     //       .setColor("Red")
       //     .setDescription("This User is currently **afk**")
     //       .setTimestamp()

      //  if (taggedMembers.length > 0) {
        //    taggedMembers.forEach(m => {
        //        afkSchema.findOne({ Guild: message.guild.id, UserID: m }, async (err, data) => {
          //          if (data.Afk) {
          //              message.reply(response)
            //        }
           //         return;
           //     })
         //   })
       // }

       // }
//}  //