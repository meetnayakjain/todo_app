export function Todos({todos}) {
    return <div>
        {todos.map(function(todo){
            return <div key={todo._id}>
                <h1>{todo.title}</h1>
                <h1>{todo.description}</h1>
                <button onClick={() => {
                fetch("http://localhost:3000/completed", {
                    method: "PUT",
                    body: JSON.stringify({
                        id: todo._id
                }),
                    headers: {
                        "Content-Type": "application/json"
                    }
                })
                    .then(async function (res) {
                        const json = await res.json();
                        alert("Todo marked as completed!");
                    });
            
            }}>{todo.completed == true ? "Completed" : "Mark as Completed"}</button>
            </div>
        })}
    </div>
}