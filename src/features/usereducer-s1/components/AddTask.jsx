import {useState} from 'react';
import './AddTask.css';

export default function AddTask ({onAddTask}){
    const defTaskName=''
    const [newTaskName, setNewTaskName] = useState(defTaskName)

    function handleChangeNewTask(ev){
        setNewTaskName(ev.target.value)
    }
    function handleAddTask(){
        onAddTask(newTaskName);
        setNewTaskName(defTaskName);
    }

    return (
        <div className="add-task">
            <input value={newTaskName} onChange={handleChangeNewTask} placeholder="New task" type="text" />
            <button className="add" onClick={handleAddTask}>Add</button>
        </div>
    )
} 
