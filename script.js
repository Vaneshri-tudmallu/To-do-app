 let form = document.querySelector("form");
let inp = document.querySelector("input");
let ul = document.querySelector("ul");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showTask() {
  ul.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.textContent = task;

    
    let btnBox = document.createElement("div");
    btnBox.classList.add("task-buttons");

   
    let editBtn = document.createElement("span");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit");
    editBtn.onclick = () => {
      let updated = prompt("Edit your task:", task);
      if (updated !== null && updated.trim() !== "") {
        tasks[index] = updated.trim();
        localStorage.setItem("tasks", JSON.stringify(tasks));
        showTask();
      }
    };

   
    let delBtn = document.createElement("span");
    delBtn.textContent = "Delete";
    delBtn.classList.add("delete");
    delBtn.onclick = () => {
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      showTask();
    };

    btnBox.appendChild(editBtn);
    btnBox.appendChild(delBtn);

    li.appendChild(btnBox);
    ul.appendChild(li);
  });
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let task = inp.value.trim();
  if (task !== "") {
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    inp.value = "";
    showTask();
  }
});

showTask();