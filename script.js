let button = document.getElementById('btn');
let todolist = document.getElementById('todo-list');
let input = document.getElementById('inp');

let todos = [];

window.onload = () => {
    todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.forEach(todo => addtodo(todo));
};

button.addEventListener('click', () => {
    if (input.value.trim() === '') return;

    todos.push(input.value);
    localStorage.setItem("todos", JSON.stringify(todos));
    addtodo(input.value);
    input.value = '';
});

function addtodo(todo) {
    let para = document.createElement('p');
    para.innerText = todo;
    todolist.appendChild(para);

    para.addEventListener('click', () => {
        para.style.textDecoration = 'line-through';
    });

    para.addEventListener('dblclick', () => {
        todolist.removeChild(para);
        // Optional: remove from localStorage too
        todos = todos.filter(t => t !== todo);
        localStorage.setItem("todos", JSON.stringify(todos));
    });
}
