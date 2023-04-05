const { model, Schema } = require('mongoose')

module.exports = model("AFK", new Schema({
    Guild: String,
    UserID: String,
    Afk: Boolean,
}))