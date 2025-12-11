
const input = document.getElementById("input");
const btn = document.getElementById("btn");
const list = document.getElementById("todoList");

btn.addEventListener("click", function(e){
     e.preventDefault();
    const value = input.value.trim();

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = value;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit"
   
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    list.appendChild(li);

    editBtn.addEventListener("click", function(e){
        e.preventDefault();

       const newText = prompt("nimadir qoshing", span.textContent);
       
       
       if (newText !== null  && newText.trim() !== "" ) {
          span.textContent = newText
       }
    })

    deleteBtn.addEventListener("click", function(){
        li.remove();
    })

})
