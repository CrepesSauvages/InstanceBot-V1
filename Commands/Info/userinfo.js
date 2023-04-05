const {
    EmbedBuilder,
    ChatInputCommandInteraction,
    ApplicationCommandOptionType,
    SlashCommandBuilder
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("userinfo")
        .setDescription("Displays the available information about the specified target.")
        .addUserOption((option) =>
            option
                .setName("target")
                .setDescription("Select the target.")
        ),
    /**
     * @param {ChatInputCommandInteraction} interaction 
     */
    async execute(interaction) {
        const target = interaction.options.getMember("target") || interaction.member;
        const { user, presence, roles } = target;
        const formatter = new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" });

        await user.fetch();

        const statusType = {
            idle: "1FJj7pX.png",
            dnd: "fbLqSYv.png",
            online: "JhW7v9d.png",
            invisible: "dibKqth.png"
        };

        const activityType = [
            "🕹 **Playing**",
            "🎙 **Streaming**",
            "🎧 **Listening to**",
            "📺 **Watching**",
            "🤹🏻‍♀️ **Custom**",
            "🏆 **Competing in**"
        ];

        const clientType = [
            { name: "desktop", text: "Computer", emoji: "💻" },
            { name: "mobile", text: "Phone", emoji: "📱" },
            { name: "web", text: "Website", emoji: "🌍" },
            { name: "offline", text: "Offline", emoji: "💤" }
        ];

        const badges = {
            BugHunterLevel1: "Bug Hunter",
            BugHunterLevel2: "Bug Buster",
            CertifiedModerator: "Discord Certified Moderator",
            HypeSquadOnlineHouse1: "House of Bravery",
            HypeSquadOnlineHouse2: "House of Brilliance",
            HypeSquadOnlineHouse3: "House of Balance",
            Hypesquad: "HypeSquad Event Attendee",
            Partner: "Discord Partner",
            PremiumEarlySupporter: "Early Nitro Supporter",
            Staff: "Discord Staff",
            VerifiedBot: "Verified Bot",
            VerifiedDeveloper: "Early Verified Bot Developer",
            ActiveDeveloper: "Developer Actif"
        };

        const clientStatus = presence?.clientStatus instanceof Object ? Object.keys(presence.clientStatus) : "offline";
        const userFlags = user.flags.toArray();

        const deviceFilter = clientType.filter(device => clientStatus.includes(device.name));
        const devices = !Array.isArray(deviceFilter) ? new Array(deviceFilter) : deviceFilter;

        interaction.reply({
            embeds: [
                new EmbedBuilder()
                    .setColor(user.hexAccentColor || "Random")
                    .setAuthor({
                        name: user.tag,
                        iconURL: `https://i.imgur.com/${statusType[presence?.status || "invisible"]}`
                    })
                    .setThumbnail(user.avatarURL({ dynamic: true, size: 1024 }))
                    .setImage(user.bannerURL({ dynamic: true, size: 1024 }))
                    .addFields(
                        { name: "💳 ID", value: user.id },
                        { name: "🎢 Activities", value: presence?.activities.map(activity => `${activityType[activity.type]} ${activity.name}`).join("\n") || "None" },
                        { name: "🤝🏻 Joined Server", value: `<t:${parseInt(target.joinedTimestamp / 1000)}:R>`, inline: true },
                        { name: "📆 Account Created", value: `<t:${parseInt(user.createdTimestamp / 1000)}:R>`, inline: true },
                        { name: "🦸🏻‍♀️ Nickname", value: target.nickname || "None", inline: true },
                        {
                            name: `🎭 Roles (${roles.cache.size - 1})`,
                            value: roles.cache.map(roles => roles).sort((a, b) => b.position - a.position).join(" ").replace("@everyone", "") || "None"
                        },
                        { name: `🏅 Badges (${userFlags.length})`, value: userFlags.length ? formatter.format(userFlags.map(flag => `**${badges[flag]}**`)) : "None" },
                        { name: `🤳🏻 Devices`, value: devices.map(device => `${device.emoji} ${device.text}`).join("\n"), inline: true },
                        { name: "🎨 Profile Colour", value: user.hexAccentColor || "None", inline: true },
                        { name: "🏋🏻‍♀️ Boosting Server", value: roles.premiumSubscriberRole ? `Since <t:${parseInt(target.premiumSinceTimestamp / 1000)}:R>` : "No", inline: true },
                        { name: "🎏 Banner", value: user.bannerURL() ? "** **" : "None" }
                    )
            ], ephemeral: true
        });
    }
};
