const z = require("zod")

const createTodo = z.object ({
    Title: z.string(),
    Description: z.string()
})

const updateTodo = z.object({
    id: z.string()
})

module.exports = {
    createTodo: createTodo,
    updateTodo: updateTodo
}
