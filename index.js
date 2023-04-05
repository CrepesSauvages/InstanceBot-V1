const { Client, GatewayIntentBits, Partials, Collection } = require("discord.js");
const logs = require("discord-logs")

const { handleLogs } = require("./Handlers/handleLogs")
const { loadEvent } = require("./Handlers/eventHandler")
const { loadCommands } = require("./Handlers/commandHandler")

const client = new Client({
    intents: [Object.keys(GatewayIntentBits)],
    partials: [Object.keys(Partials)],
})

logs(client, {
    debug: true,
});



client.events = new Collection();
client.commands = new Collection()
client.config = require("./config.json")

const Deezer = require("erela.js-deezer");
const Apple = require("erela.js-apple");
const { Manager } = require("erela.js");
const { LavasfyClient } = require("lavasfy");

client.lavasfy = new LavasfyClient(
    {
        clientID: client.config.spotifyClientID,
        clientSecret: client.config.spotifySecret,
        filterAudioOnlyResult: true,
        autoResolve: true,
        useSpotifyMetadata: true,
        playlistPageLoadLimit: 1,
    },
    client.config.nodes
);

client.manager = new Manager({
    nodes: client.config.nodes,
    plugins: [new Apple(), new Deezer()],
    send: (id, payload) => {
        let guild = client.guilds.cache.get(id);
        if (guild) guild.shard.send(payload);
    },
});

client.login(client.config.tokendev).then(() => {
    handleLogs(client)
    loadEvent(client);
    loadCommands(client);
});


module.exports = client;