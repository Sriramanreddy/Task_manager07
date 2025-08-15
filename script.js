const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task');
const taskList = document.getElementById('task-list');
const themeToggle = document.getElementById('theme-toggle');

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => createTaskElement(task.text, task.completed));
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll('#task-list li').forEach(li => {
    tasks.push({
      text: li.querySelector('span').textContent,
      completed: li.classList.contains('completed')
    });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function createTaskElement(text, completed = false) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = text;
  li.appendChild(span);

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '❌';
  deleteBtn.onclick = () => {
    li.remove();
    saveTasks();
  };
  li.appendChild(deleteBtn);

  li.onclick = () => {
    li.classList.toggle('completed');
    saveTasks();
  };

  if (completed) li.classList.add('completed');
  taskList.appendChild(li);
}

addTaskBtn.onclick = () => {
  const text = taskInput.value.trim();
  if (text) {
    createTaskElement(text);
    saveTasks();
    taskInput.value = '';
  }
};

themeToggle.onclick = () => {
  document.body.classList.toggle('dark-mode');
};

loadTasks();