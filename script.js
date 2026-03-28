const dashboards = document.querySelectorAll('.dashboard');
const tabBtns = document.querySelectorAll('.tab-btn');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    dashboards.forEach(d => d.classList.remove('active'));
    document.getElementById(btn.dataset.dashboard).classList.add('active');
  });
});

// ------------------ Tasks Dashboard ------------------
let tasks = [];
const taskList = document.getElementById('taskList');
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const searchInput = document.getElementById('searchInput');
const taskCtx = document.getElementById('taskChart').getContext('2d');
let taskChart;

async function fetchTasks() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10');
  tasks = await res.json();
  renderTasks();
  renderTaskChart();
}

function renderTasks(filteredTasks) {
  taskList.innerHTML = '';
  const display = filteredTasks || tasks;
  display.forEach(t => {
    const card = document.createElement('div');
    card.className = 'task-card';
    card.innerHTML = `
      <span>${t.title}</span>
      <button onclick="deleteTask(${t.id})">&times;</button>
    `;
    taskList.appendChild(card);
  });
}

addTaskBtn.addEventListener('click', () => {
  const title = taskInput.value.trim();
  if (!title) return alert('Enter a task');
  const newTask = { id: Date.now(), title, completed: false };
  tasks.push(newTask);
  renderTasks();
  renderTaskChart();
  taskInput.value = '';
});

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
  renderTaskChart();
}

searchInput.addEventListener('input', () => {
  const q = searchInput.value.toLowerCase();
  const filtered = tasks.filter(t => t.title.toLowerCase().includes(q));
  renderTasks(filtered);
});

function renderTaskChart() {
  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.length - completed;
  if (taskChart) taskChart.destroy();
  taskChart = new Chart(taskCtx, {
    type: 'doughnut',
    data: { labels: ['Completed','Pending'], datasets: [{ data:[completed,pending], backgroundColor:['#4a90e2','#ffce56'] }] }
  });
}

// Simulated real-time update
setInterval(() => {
  const randomTask = tasks[Math.floor(Math.random()*tasks.length)];
  if(randomTask) randomTask.completed = !randomTask.completed;
  renderTasks();
  renderTaskChart();
}, 10000);

fetchTasks();

// ------------------ Projects Dashboard ------------------
const projectList = document.getElementById('projectList');
const projects = [
  { id: 1, name: 'Website Redesign', status: 'In Progress' },
  { id: 2, name: 'Mobile App', status: 'Completed' },
  { id: 3, name: 'Marketing Campaign', status: 'Pending' },
];

projects.forEach(p => {
  const card = document.createElement('div');
  card.className = 'project-card';
  card.innerHTML = `<h3>${p.name}</h3><p>Status: ${p.status}</p>`;
  projectList.appendChild(card);
});

// ------------------ User Stats Dashboard ------------------
const userCtx = document.getElementById('userChart').getContext('2d');
const userChart = new Chart(userCtx, {
  type: 'bar',
  data: {
    labels: ['Alice', 'Bob', 'Charlie', 'David'],
    datasets: [{
      label: 'Tasks Completed',
      data: [12, 19, 7, 14],
      backgroundColor: '#4a90e2'
    }]
  },
  options: { responsive: true }
});

// ------------------ Live Feed Dashboard ------------------
const newsFeed = document.getElementById('newsFeed');
async function fetchNews() {
  const res = await fetch('https://api.currentsapi.services/v1/latest-news?apiKey=demo');
  const data = await res.json().catch(()=>({news: [{title: "Demo news feed"}]}));
  newsFeed.innerHTML = '';
  data.news.forEach(n => {
    const li = document.createElement('li');
    li.textContent = n.title;
    newsFeed.appendChild(li);
  });
}

// Auto-refresh live feed
setInterval(fetchNews, 15000);
fetchNews();