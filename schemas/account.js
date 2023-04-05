const { Schema, model } = require("mongoose");
const accountSchema = new Schema({
    Guild: String,
    User: String,
    Bank: Number,
    Wallet: Number
});

module.exports = model("Account", accountSchema);