import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import AddTasks from './components/AddTasks';
import ShowTasks from './components/ShowTasks';
import './App.css';

function App() {

  const [taskList, setTaskList] = useState(JSON.parse(localStorage.getItem('taskList')) || [{ id: 123, name: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.", time: "02:09:32 AM 05/08/2025." },
  { id: 1234, name: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.", time: "02:09:32 AM 05/08/2025." },
  ])
  const [task, setTask] = useState({})

  useEffect(() => {
    localStorage.setItem("taskList", JSON.stringify(taskList))
  }, [taskList])

  return (
    <>

      <div className="App">
        <Header />
        <AddTasks
          taskList={taskList}
          setTaskList={setTaskList}
          task={task}
          setTask={setTask}
        />
        <ShowTasks
          taskList={taskList}
          setTaskList={setTaskList}
          task={task}
          setTask={setTask}
        />
        
      </div>

    </>
  );
}

export default App;
