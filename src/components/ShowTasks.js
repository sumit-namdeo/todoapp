import React from 'react'

export default function ShowTasks({ taskList, setTaskList, task, setTask }) {

    const handleClearAll = () => {
        setTaskList([]);
    }

    const handleDelete = (id) => {
        const updatedTaskList = taskList.filter(task => id !== task.id);
        setTaskList(updatedTaskList)
    }

    const handleEdit = (id) => {
        const selectedTask = taskList.find(task => task.id === id);        
        setTask(selectedTask);

    }


    return (

        <section className="taskcontainer">

            <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-4 p-4">

                <h2 id="floating_helper_text" className="text-left mt-2 text-dark dark:text-dark">To Do <span>({taskList.length})</span></h2>

                <button onClick={handleClearAll} className="text-right text-blue-600 dark:text-blue-500 hover:underline">Clear All</button>
            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">

                {
                    taskList.map((task) => (
                        <div className="p-4 bg-white shadow rounded" key={task.id}>
                            <card href="#" className="block max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">

                                <h6 className="mb-4 text-left text-md font-normal tracking-tight text-gray-900 dark:text-white">{task.name}</h6>
                                <p className="font-normal text-left text-gray-700 dark:text-gray-400 text-xs italic">{task.time}</p>
                                <div className="trash-edit mt-5 text-right">
                                    <i onClick={() => handleEdit(task.id)} className="bi bi-pencil mr-3 text-green-500"></i>
                                    <i onClick={() => handleDelete(task.id)} className="bi bi-trash text-red-500"></i>
                                </div>
                            </card>
                        </div>
                    ))
                }


            </div >
        </section >

    )
}
