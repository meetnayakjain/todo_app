const mongoose = require("mongoose")

mongoose.connect("mongodb+srv://meetnayak:htW9yBVSKmtDotSF@cluster0.ebq1yrr.mongodb.net/todos")

const TodoSchema = new mongoose.Schema({
    Title : String,
    Description: String,
    completed: Boolean
})

const todo = mongoose.model('todos', TodoSchema)

module.exports = {
    todo
}

