const { Schema, model } = require("mongoose");
const ClientDB = new Schema({
        Client: Boolean,
        Memory: Array,
});

module.exports = model("ClientDB", ClientDB);