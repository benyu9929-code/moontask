// 2025-2030 月相精簡數據
const MOON_DATA = [
    { type: 'New', date: '2025-01-29' }, { type: 'Full', date: '2025-02-12' },
    { type: 'New', date: '2025-02-28' }, { type: 'Full', date: '2025-03-14' },
    { type: 'New', date: '2026-01-19' }, { type: 'Full', date: '2026-02-01' } // ...可繼續增加
];

function updateMoon() {
    const today = new Date().toISOString().split('T')[0];
    const nNew = MOON_DATA.find(m => m.type === 'New' && m.date >= today);
    const nFull = MOON_DATA.find(m => m.type === 'Full' && m.date >= today);
    document.getElementById('next-new-moon').innerText = nNew ? nNew.date : "待更新";
    document.getElementById('next-full-moon').innerText = nFull ? nFull.date : "待更新";
}

let tasks = JSON.parse(localStorage.getItem('moonTasks')) || [];

function renderTasks() {
    const list = document.getElementById('task-list');
    list.innerHTML = '';
    tasks.forEach((task, i) => {
        const mailUrl = `mailto:${task.email}?subject=${encodeURIComponent(task.title)}&body=指派任務給您`;
        list.innerHTML += `<li class="task-item">
            <div>${task.title}</div>
            <div>
                <a href="${mailUrl}">📧</a>
                <a href="tel:${task.phone}">📞</a>
                <span onclick="deleteTask(${i})">🗑️</span>
            </div>
        </li>`;
    });
}

function addTask() {
    const title = document.getElementById('task-title').value;
    const email = document.getElementById('assignee-email').value;
    const phone = document.getElementById('assignee-phone').value;
    if(!title) return alert("請輸入任務");
    tasks.push({title, email, phone});
    localStorage.setItem('moonTasks', JSON.stringify(tasks));
    renderTasks();
}

function deleteTask(i) {
    tasks.splice(i, 1);
    localStorage.setItem('moonTasks', JSON.stringify(tasks));
    renderTasks();
}

// 簡易通知請求
function setupNotifications() {
    Notification.requestPermission().then(perm => {
        if(perm === 'granted') alert('通知功能已啟動！(當網頁開啟時生效)');
    });
}

updateMoon();
renderTasks();