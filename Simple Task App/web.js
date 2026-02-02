const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const priorityInput = document.getElementById("priority");
const imageInput = document.getElementById("image");
const addBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


tasks.forEach((task) => createTask(task));

addBtn.addEventListener("click", function () {
  const title = titleInput.value;
  const description = descriptionInput.value;
  const priority = priorityInput.value;
  const imageFile = imageInput.files[0];

  if (title === "" || description === "") {
    alert("Please fill all fields");
    return;
  }


  if (imageFile) {
    const reader = new FileReader();
    reader.onload = function () {
      addTaskToList(title, description, priority, reader.result);
    };
    reader.readAsDataURL(imageFile);
  } else {
    addTaskToList(title, description, priority, "");
  }

  titleInput.value = "";
  descriptionInput.value = "";
  imageInput.value = "";
});

function addTaskToList(title, description, priority, image) {
  const task = { title, description, priority, image, completed: false };
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  createTask(task);
}

function createTask(task) {
  const taskDiv = document.createElement("div");
  taskDiv.classList.add("task", task.priority);

  if (task.completed) taskDiv.classList.add("completed");

  taskDiv.innerHTML = `
    <h3>${task.title}</h3>
    <p>${task.description}</p>
    <small>Priority: ${task.priority}</small><br>
    ${task.image ? `<img src="${task.image}">` : ""}
    <br><br>
    <button class="completeBtn">Complete</button>
    <button class="deleteBtn">Delete</button>
  `;

  taskList.appendChild(taskDiv);

 

  taskDiv.querySelector(".completeBtn").addEventListener("click", function () {
    taskDiv.classList.toggle("completed");
    task.completed = !task.completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  });


  
  taskDiv.querySelector(".deleteBtn").addEventListener("click", function () {
    taskDiv.remove();
    tasks = tasks.filter((t) => t !== task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
  });
}
