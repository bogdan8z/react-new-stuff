import {useState} from 'react';
import AddTask from './AddTask.jsx';
import TaskList from './TaskList.jsx';
import './Tasks.css';

let nextId = 1;

export default function Tasks()  {
    const [tasks, setTasks] = useState([])


    function handleDeleteTask(taskId){
        setTasks(tasks.filter(ta =>
                  ta.id !== taskId
                ))
    }
    function handleAddTask(taskName){        
        setTasks(
            [
                ...tasks,
                {id: nextId++, name: taskName}
            ]
        )
    }

    function handleSaveTask(name, id){      
        setTasks(tasks.map(ta =>{
            if(ta.id === id){
                return {
                    id:id,
                    name:name
                }
            }
           else{
                return ta;
            }
        }))
    }

    return (
        <div className="tasks task-container">
        <p> - without reducer</p> 
        <TaskList onDeleteTask={handleDeleteTask} tasks={tasks} onSaveTask={handleSaveTask} />
        <AddTask onAddTask={handleAddTask} />
        </div>
    )
}
