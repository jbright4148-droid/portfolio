/* ==========================================================================
   COS 106 - DASHBOARD SYSTEM METRICS CONTROLLER & CANVAS CHART ENGINE
   ========================================================================== */

let academicTasks = JSON.parse(localStorage.getItem('academic_tasks')) || [
    { id: 1, name: "Finalize Web Project Deliverables", priority: "urgent", date: "2026-07-10", completed: false },
    { id: 2, name: "Review MTH101 Matrices Modules", priority: "medium", date: "2026-07-15", completed: true }
];

document.addEventListener('DOMContentLoaded', () => {
    initTaskEngine();
    updateDashboardMetrics();
});

function initTaskEngine() {
    const form = document.getElementById('taskForm');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const newTask = {
                id: Date.now(),
                name: document.getElementById('taskName').value,
                priority: document.getElementById('taskPriority').value,
                date: document.getElementById('taskDate').value,
                completed: false
            };
            academicTasks.push(newTask);
            syncTaskStorage();
            form.reset();
        });
    }
    renderTaskElementsList();
}

function syncTaskStorage() {
    localStorage.setItem('academic_tasks', JSON.stringify(academicTasks));
    renderTaskElementsList();
    updateDashboardMetrics();
}

function renderTaskElementsList() {
    const container = document.getElementById('taskListContainer');
    if(!container) return;
    container.innerHTML = '';

    if(academicTasks.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#666;">No milestones queued in memory block loop pipeline context.</p>';
        return;
    }

    academicTasks.forEach(task => {
        const row = document.createElement('div');
        row.className = `task-item priority-${task.priority} ${task.completed ? 'completed' : ''}`;
        row.innerHTML = `
            <div style="display:flex; align-items:center; gap:1rem;">
                <input type="checkbox" ${task.completed ? 'checked' : ''} onclick="toggleTaskCompletionState(${task.id})" aria-label="Toggle task compilation status">
                <span><strong>${task.name}</strong> <small style="color:#666;">(${task.date})</small></span>
            </div>
            <button onclick="removeTaskItem(${task.id})" style="background:none; border:none; color:#E63946; cursor:pointer;" aria-label="Purge data record node"><i class="fas fa-trash"></i></button>
        `;
        container.appendChild(row);
    });
}

function toggleTaskCompletionState(id) {
    academicTasks = academicTasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    syncTaskStorage();
}

function removeTaskItem(id) {
    academicTasks = academicTasks.filter(t => t.id !== id);
    syncTaskStorage();
}

function updateDashboardMetrics() {
    const total = academicTasks.length;
    const completed = academicTasks.filter(t => t.completed).length;
    const pending = total - completed;

    document.getElementById('totalTasksCount').textContent = total;
    document.getElementById('completedTasksCount').textContent = completed;
    document.getElementById('pendingTasksCount').textContent = pending;

    drawCanvasProgressDonut(completed, total);
}

function drawCanvasProgressDonut(completed, total) {
    const canvas = document.getElementById('progressChart');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 80;

    // Base Frame Ring Background Track Rendering Loop
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 16;
    ctx.stroke();

    // Data Progression ARC Stroke Computation Vector Path Matrix Mapping
    if(total > 0) {
        const percentage = completed / total;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, -Math.PI / 2, (-Math.PI / 2) + (2 * Math.PI * percentage));
        ctx.strokeStyle = '#7EB69B'; // Sage Green
        ctx.lineWidth = 16;
        ctx.stroke();
    }

    // Interior Dynamic Metrics Statistics Typography Text Positioning Inner Node
    ctx.font = 'bold 18px Lato';
    ctx.fillStyle = '#2C3E50';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const percentLabel = total > 0 ? Math.round((completed / total) * 100) : 0;
    ctx.fillText(`${percentLabel}% Done`, centerX, centerY);
}