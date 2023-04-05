const { ShardingManager } = require('discord.js');

const manager = new ShardingManager('./index.js', { token: 'ODU5MTk2ODQ4NDYzNjc1NDIz.G5XNbU.FB5BxB3t1hNZgKDCB78LNUBHzM6zchV8GAWSeQ' });

manager.on('shardCreate', shard => console.log(`Launched shard ${shard.id}`));

manager.spawn();