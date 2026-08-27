

// 1. Select DOM Elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');

/**
 * Updates the visibility of the empty state placeholder.
 * If there are no tasks in the list, the empty message is shown.
 */
function updateEmptyState() {
    if (taskList.children.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }
}

/**
 * Creates and appends a new task item to the list.
 * @param {string} taskText - The text description of the task.
 */
function addTask(taskText) {
    // Create the <li> element for the task
    const li = document.createElement('li');
    li.className = 'task-item';

    // Create the span for task text
    const textSpan = document.createElement('span');
    textSpan.className = 'task-text';
    textSpan.textContent = taskText;

    // Create container for action buttons
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'task-actions';

    // Create "Complete" button
    const completeBtn = document.createElement('button');
    completeBtn.type = 'button';
    completeBtn.className = 'btn-action btn-complete';
    completeBtn.textContent = 'Complete';

    // Event listener to toggle completed status
    completeBtn.addEventListener('click', function () {
        li.classList.toggle('completed');
        if (li.classList.contains('completed')) {
            completeBtn.textContent = 'Undo';
        } else {
            completeBtn.textContent = 'Complete';
        }
    });

    // Create "Delete" button
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn-action btn-delete';
    deleteBtn.textContent = 'Delete';

    // Event listener to delete task
    deleteBtn.addEventListener('click', function () {
        li.remove();
        updateEmptyState();
    });

    // Assemble the buttons into the actions container
    actionsDiv.appendChild(completeBtn);
    actionsDiv.appendChild(deleteBtn);

    // Assemble the full task item
    li.appendChild(textSpan);
    li.appendChild(actionsDiv);

    // Append task item to the <ul>
    taskList.appendChild(li);

    // Update empty state view
    updateEmptyState();
}

// 2. Handle Form Submission
taskForm.addEventListener('submit', function (event) {
    // Prevent the default form submission behavior (page reload)
    event.preventDefault();

    const taskText = taskInput.value.trim();

    // Ensure input is not empty
    if (taskText !== '') {
        addTask(taskText);

        // Clear input field and return focus
        taskInput.value = '';
        taskInput.focus();
    }
});

// Initialize empty state check on page load
updateEmptyState();
