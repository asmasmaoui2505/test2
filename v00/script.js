//Extract item by IDs
var divTodos = document.getElementById("sortie");
var add_todoBtn = document.getElementById("add");
var todo_value = document.getElementById("todo");
var dltAll_todoBtn = document.getElementById("deleteAll");
var dltItm_todoBtn = document.getElementById("deleteItem");
var checkbox = document.getElementById("check");

var listOfTodos = [];
//Display Data
function display() {
  divTodos.innerHTML = "";
  for (var i = 0; i < listOfTodos.length; i++) {
    divTodos.innerHTML += `<label><input id="todo-${i}" type="checkbox"> ${listOfTodos[i]} <br> </label>`;
  }
}
//add using the "Enter" key
todo_value.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    if (todo_value.value === "") {
      alert("input in empty");
    } else {
      listOfTodos.push(todo_value.value);
      display();
      todo_value.value = "";
    }
  }
});
//add using a button

add_todoBtn.addEventListener("click", function () {
  if (todo_value.value === "") {
    alert("input in empty");
  } else {
    listOfTodos.push(todo_value.value);
    display();
    todo_value.value = "";
  }
});

//Delete All todos
dltAll_todoBtn.addEventListener("click", function () {
  listOfTodos = [];
  display();
});

//Delete One/multiple todos
dltItm_todoBtn.addEventListener("click", function () {
    // Check if there is at least one checked checkbox
    const isAnyChecked = listOfTodos.some((todo, i) => {
        const checkbox = document.getElementById(`todo-${i}`);
        return checkbox.checked;
    });

    if (!isAnyChecked) {
        alert("Please select at least one todo to delete!");
        return;
    }
    listOfTodos = listOfTodos.filter((todo, i) => {
        const checkbox = document.getElementById(`todo-${i}`);
        return !checkbox.checked; // keep only unchecked
    });

    display();
});

display();
