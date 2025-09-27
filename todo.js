const addBtm = document.getElementById('addBtn')
const textArea = document.querySelector("textarea") //grabs text inside textarea
const todoContainer = document.querySelector(".todoContainer") //grabs the entire todoContainer *class* div and its children

let todoList = [] //isnt a const since it constantly changes

function addTodo(){
    const todo = textArea.value //gets the string of the textArea
    //window.alert(todo)
    if(!todo){ //checks if no message
        window.alert("NO MESSAGE!")
        return      //ends the if function, no need to do more.
    }
    //add the todo to the todo list
    todoList.push(todo)
    textArea.value=""
    updateUI() //call the update UI function
}

function updateUI(){
    //create var to store new html
    let newHTML =""
    
    todoList.forEach((todoElement,todoIndex)=>{ //arrow function; shows a forEach for the todoList
                                //Index of the box is set every time into a list
        
        newHTML+=`<div class="todo">
                <p>${todoElement}</p>
                <div class="buttonContainer">
                    <button class="iconButton" onclick="editTodo(${todoIndex})">
                        <img src="https://codehs.com/uploads/faa29aeeb28cecc7c70b4988f8e005e8" id="icon">
                    </button>
                    <button class="iconButton" style="margin-left:5px;" onclick="deleteTodo(${todoIndex})">
                        <img src="https://codehs.com/uploads/c5e2b48e7b8c7e4f94de1bd96477d342" id="icon">
                    </button>
                </div>
            </div>`
    })
    //after forEach loop, still inside function
    //update HTML on webpage
    todoContainer.innerHTML = newHTML
    
    localStorage.setItem("todos", JSON.stringify({todoList}))
}

function editTodo(index){
    //window.alert("This is the edit function. work in progress")
    
    //in the textarea, shows what item is to be edited; gets string
    textArea.value=todoList[index]
    //goes through the list and takes out the edited item
    // === checks equality of value and data type
    todoList=todoList.filter((element, elementIndex)=>{
        if(index===elementIndex){
            return false
        }
        return true
    })
    //update the page
    updateUI()
}

function deleteTodo(index){
    //window.alert("This is the delete function. work in progress")
    //goes through the list and takes out the edited item
    todoList=todoList.filter((element, elementIndex)=>{
        if(index===elementIndex){
            return false
        }
        return true
    })
    //update the page
    updateUI()
    
}

function initialLoad(){
    //if local storage is empty, end function
    if(!localStorage.getItem('todos')){
        return
    }
    
    //set the todolist to the values in local storage
    todoList=JSON.parse(localStorage.getItem("todos")).todoList
    
    //update Page
    updateUI()
}

initialLoad()
//call the todo function when addBtn is clicked
addBtn.addEventListener('click', addTodo)