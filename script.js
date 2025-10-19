//select dom elements
const input = document.getElementById('todo-input')
const addButton =document.getElementById('add-btn')
const list =document.getElementById('todo-list')

//try to load saved todos from local storage (if any)
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];


function saveTodos(){           //Saving current tools array to localstorage
    localStorage.setItem('todos', JSON.stringify(todos));
}

// create a dom node for a todo object and append it to the list
function createTodoNode(todo,index){
    const li = document.createElement('li');

    //checkbox to toggle completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", ()=> {
        todo.completed = checkbox.checked;

        //TODO: visual feedback: strike-through when completed
    textSpan.style.textDecoration = todo.completed ? 'line-through' : "";    
    saveTodos();
    })




//Text of the TODO
const textSpan = document.createElement("span");
textSpan.textContent = todo.text;
textSpan.style.margin = '0 8px';
if(todo.completed){
    textSpan.style.textDecoration ='line-through';
}
    //add double click listener to edit TODO
    textSpan.addEventListener("dblclick", ()=>{
        const newText = prompt("Edit todo", todo.text);
        if(newText !== null){
            todo.text = newText.trim()
            textSpan.textContent = todo.text;
            saveTodos();
        }
    } )


    // delete TODO button
    const delBtn = document.createElement('button');
    delBtn.textContent =" Delete";
    delBtn.addEventListener('click', ()=>{
        todos.splice(index, 1);
        render();
        saveTodos();
    })

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(delBtn);
    return li


}


// render the whole todo list from todo array
function render(){
    list.innerHTML ='';

//recreate each item
    todos.forEach((todo, index) => {
        const node = createTodoNode(todo,index);
        list.appendChild(node)
    });
} 

function addtodo(){
    const text = input.value.trim();
    if(!text){
        return
    }

    // push new ToDo object
    todos.push({ text: text,completed: false});
    input.value ='';
    render()
    saveTodos()
}

addButton.addEventListener("click",addtodo);
render();




