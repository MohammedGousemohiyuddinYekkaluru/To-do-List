//select DOM Elements

const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');


//trying to do load saved todos from localStorage (if any)

const saved = localStorage.getItem('todos');
const todos = saved? JSON.parse(saved) : [];


function saveTodos(){
    //saving current todos array to the localStorage
    localStorage.setItem('todos', JSON.stringify(todos));
}

//creating a DOM node for a todo object and append it to the list

function createTodoNode(todo, index){
    const li = document.createElement('li');

    //checkbox to toggle completion
    const  checkBox = document.createElement('input');
    checkBox.type = 'checkbox';
    checkBox.checked = !!todo.completed;
    checkBox.addEventListener('change', () => {
        todo.completed = checkBox.checked;

        //TODO : visual feedback : strike through when completed
        textSpan.style.textDecoration = todo.completed? "line-through" : "";
        saveTodos();
    })

    //text of todo
    const textSpan = document.createElement('span');
    textSpan.textContent = todo.text;
    textSpan.style.margin = '0 8px';
    if(todo.completed){
        textSpan.style.textDecoration = 'line-through';
    }
        //add double click event listener to edit todo
        textSpan.addEventListener('dblclick', ()=> {
            const newText = prompt('Edit todo', todo.text);
            if(newText !== null){
                todo.text = newText.trim();
                textSpan.textContent = todo.text;
                saveTodos();
            }
        })
        //Delete todo button
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', () => {
            todos.splice(index, 1);
            render();
            saveTodos();
        })

        li.appendChild(checkBox);
        li.appendChild(textSpan);
        li.appendChild(delBtn);
        return li;

}

//rendering the whole todo list from todos array

function render(){
    list.innerHTML = '';

    //recreating each item
    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node);
    });
}

function addTodo(){
    const text = input.value.trim();
    if(!text){
        return;
    }
    //push a new todo object

    todos.push({text, completed: false});
    input.value = '';
    render();
    saveTodos();
}

addBtn.addEventListener('click', addTodo);
render();