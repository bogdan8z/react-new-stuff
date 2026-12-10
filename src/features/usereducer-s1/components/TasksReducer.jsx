import AddTask from './AddTask.jsx';
import {useReducer} from 'react';
import TaskList from './TaskList.jsx';
import './TasksReducer.css';

let nextId = 1;

export default function TasksReducer()  {
    const [tasks, dispatchTask] = useReducer(taskReducer,[])


    function handleDeleteTask(taskId){
        dispatchTask({
            type:"task_deleted",
            id: taskId
            })
    }
    function handleAddTask(taskName){        
        dispatchTask({
            type: "task_added",
            id: nextId++,
            name: taskName
            })
    }

    function handleSaveTask(name, id){      
        dispatchTask({
            type: "task_updated",
            id,
            name
        })
    }

    return (
        <div className="tasks-reducer task-container">
        <p> - with reducer</p> 
        <TaskList onDeleteTask={handleDeleteTask} tasks={tasks} onSaveTask={handleSaveTask} />
        <AddTask onAddTask={handleAddTask} />
        </div>
    )
}

function taskReducer(tasks, action){
    switch(action.type) {
        case "task_deleted":
            return tasks.filter(ta =>
                  ta.id !== action.id
                )
            break;
        case "task_added":
            return [
                ...tasks,
                {id: action.id, name: action.name}
            ]
            break;  
            case "task_updated":
            return tasks.map(ta =>{
                if(ta.id === action.id){
                    return {
                        id:action.id,
                        name:action.name
                    }
                }
            else{
                    return ta;
                }
            })
            break;
    } 
    throw Error('Unknown action.' + action.type);
}
