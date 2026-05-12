function addTask() {
    // Get input value
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();
    
    // Check if empty
    if (taskText === '') return;
    
    // Create list item
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${taskText}</span>
        <button onclick="deleteTask(this)">Delete</button>
    `;
    
    // Add to list
    document.getElementById('taskList').appendChild(li);
    
    // Clear input
    input.value = '';
}

function deleteTask(button) {
    button.parentElement.remove();
}

// Add task with Enter key
document.getElementById('taskInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});