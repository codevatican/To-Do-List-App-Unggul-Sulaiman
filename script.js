const form = document.getElementById("todo-form");
const todoList = document.getElementById("todo-list");
const doneList = document.getElementById("done-list");

const deleteAllBtn = document.getElementById("delete-all");

const filterDate = document.getElementById("filter-date");
const filterPrioritas = document.getElementById("filter-prioritas");
const filterDoneDate = document.getElementById("filter-done-date");

const countLow = document.getElementById("count-low");
const countMedium = document.getElementById("count-medium");
const countHigh = document.getElementById("count-high");
const countOverdue = document.getElementById("count-overdue");
const countDone = document.getElementById("count-done");

const currentTime = document.getElementById("current-time");

let tasks = [];
let doneTasks = [];

// Waktu real-time
function updateTime() {
  const now = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  currentTime.textContent = now.toLocaleDateString("id-ID", options);
}
setInterval(updateTime, 1000);
updateTime();

// Fungsi render semua task
function renderTasks() {
  todoList.innerHTML = "";
  doneList.innerHTML = "";

  let overdueCount = 0;
  let low = 0,
    med = 0,
    high = 0;

  const now = new Date();

  tasks.forEach((task, index) => {
    const deadline = new Date(task.deadline);
    const overdue = deadline < now && !task.done;
    if (overdue) overdueCount++;

    if (!task.done) {
  if (task.priority === 'low') low++;
  if (task.priority === 'medium') med++;
  if (task.priority === 'high') high++;

  if (
    (filterDate.value === '' || task.deadline.startsWith(filterDate.value)) &&
    (filterPrioritas.value === '' || task.priority === filterPrioritas.value)
  ) {
    const li = document.createElement('li');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.addEventListener('change', () => {
      task.done = true;
      doneTasks.push({...task});
      renderTasks();
    });

    const info = document.createElement('div');
    info.className = 'task-info';
    info.innerHTML = `
      <strong>${task.description}</strong><br/>
      Prioritas: ${task.priority}<br/>
      Deadline: ${task.deadline} ${overdue ? '<span class="overdue-label">⏰ Overdue</span>' : ''}<br/>
      Dibuat: ${task.createdAt}
    `;

    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = 'Hapus';
    delBtn.addEventListener('click', () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    const actions = document.createElement('div');
    actions.className = 'task-actions';
    actions.appendChild(delBtn);

    if (overdue) li.classList.add('overdue-task');

    li.appendChild(checkbox);
    li.appendChild(info);
    li.appendChild(actions);

    todoList.appendChild(li);
      }
    }
  });

  doneTasks.forEach((task, i) => {
  if (
    filterDoneDate.value === '' ||
    task.createdAt.startsWith(filterDoneDate.value)
  ) {
    const li = document.createElement('li');
    li.classList.add('done-task');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = true;
    checkbox.addEventListener('change', () => {
      task.done = false;
      tasks.push({...task});
      doneTasks.splice(i, 1);
      renderTasks();
    });

    const info = document.createElement('div');
    info.className = 'task-info';
    info.innerHTML = `
      <strong>${task.description}</strong><br/>
      Prioritas: ${task.priority}<br/>
      Deadline: ${task.deadline}<br/>
      Dibuat: ${task.createdAt}
    `;

    li.appendChild(checkbox);
    li.appendChild(info);
    doneList.appendChild(li);
  }
    });


  // Update counter
  countLow.textContent = low;
  countMedium.textContent = med;
  countHigh.textContent = high;
  countOverdue.textContent = overdueCount;
  countDone.textContent = doneTasks.length;
}

// Tambah task baru
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const desc = document.getElementById("deskripsi").value.trim();
  const priority = document.getElementById("prioritas").value;
  const deadline = document.getElementById("deadline").value;

  if (!desc || !priority || !deadline) return;

  const createdAt = new Date().toISOString().slice(0, 16); // yyyy-mm-ddThh:mm
  tasks.push({
    description: desc,
    priority,
    deadline,
    createdAt,
    done: false,
  });

  form.reset();
  renderTasks();
});

// Hapus semua
deleteAllBtn.addEventListener("click", () => {
  if (confirm("Yakin ingin menghapus semua tugas?")) {
    tasks = [];
    doneTasks = [];
    renderTasks();
  }
});

// Filter live
filterDate.addEventListener("input", renderTasks);
filterPrioritas.addEventListener("change", renderTasks);
filterDoneDate.addEventListener("input", renderTasks);

// Inisialisasi
renderTasks();
