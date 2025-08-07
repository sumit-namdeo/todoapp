import React from 'react'

export default function AddTasks({ taskList, setTaskList, task, setTask }) {

    const handleSubmit = (event) => {

        event.preventDefault();
        const date = new Date();

        if (task.id) {

            const updatedTaskList = taskList.map(
                todo => todo.id === task.id ? {
                    id: task.id, name: task.name, time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()
                        } `
                } : todo
            )

            setTaskList(updatedTaskList);
            setTask({})

        } else {

            const newTask = {
                id: date.getTime(), name: event.target.taskName.value, time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()
                    } `
            }

            setTaskList([...taskList, newTask]);
            event.target.taskName.value = "";
            setTask({})

        }

    }


    return (
        <section className="addTask mt-5">
            <form onSubmit={handleSubmit} className="max-w-sm mx-auto">
                <div className="mb-5">
                    <label htmlFor="taskName" className="block mb-2 text-sm font-medium text-gray-900 dark:text-dark">{task.id ? 'Update Task' : 'Add Task'}</label>

                    <input type="text" name='taskName' id="taskName" className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-xs-light" placeholder="add task" value={task.name || ""} onChange={event => setTask({ ...task, name: event.target.value })} required />
                </div>

                <button type="submit" className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700">{task.id ? 'Update' : 'Submit'}</button>
            </form>
        </section>
    )
}
