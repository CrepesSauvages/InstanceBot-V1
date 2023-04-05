const { Client, ActivityType} = require("discord.js")
const mongoose = require("mongoose")
const config = require("../../config.json")
const Levels = require("discord.js-leveling")
const chalk = require("chalk")
const { consoleInfo } = require("../../utils/start/info")
const { updateStatusDB } = require("../../utils/command/status");

module.exports = {
    name: "ready",
    once: true,
    async execute(client) {

        client.manager.init(client.user.id);
        client.lavasfy.requestToken();

        await mongoose.connect(config.mongodb || "", {
            keepAlive: true,
        });

        if (mongoose.connect) {
            console.log(
                chalk.green("[DATABASE] ") +
                chalk.white("MongoDB Connection Succesful"))
        }

        Levels.setURL(config.mongodb)

        const { user, ws } = client;
        const ping = ws.ping;
        
        setInterval(async function () {
            {
                statuttext = [
                    `・❓┆/help`,
                    `・💻┆${client.guilds.cache.size} servers`,
                    `・🏓┆ ${ping} ms`,
                    `・🏷️┆Version ${config.version}`
                ];
            }
            const randomText = statuttext[Math.floor(Math.random() * statuttext.length)];
            client.user.setPresence({ activities: [{ name: randomText, type: ActivityType.Playing }], status: 'online' });
        }, 5000)
    
        //consoleInfo()
       

        console.log(
            chalk.green("[BOT] ") +
            chalk.white(`${client.user.username} is now online`)
        )
        const MemoryArr = [];
        await updateStatusDB(MemoryArr);
        
    }
}