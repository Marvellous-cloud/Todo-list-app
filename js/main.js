function addTask() {
    const newTask = document.getElementById('taskInput').value;

    if (newTask === '') {
        alert('Please enter a task');
        return;
    }

    if (document.getElementById('task1').value === '') {
        document.getElementById('task1').value = newTask;
    }

    else if (document.getElementById('task2').value === '') {
        document.getElementById('task2').value = newTask;
    }

    else if (document.getElementById('task3').value === '') {
        document.getElementById('task3').value = newTask;
    }

    else if (document.getElementById('task4').value === '') {
        document.getElementById('task4').value = newTask;
    }

    else {
        alert('Delete one task before adding another');
        return;
    }

    document.getElementById('taskInput').value = '';
}

function deleteTask(taskId) {
    document.getElementById(taskId).value = '';
}