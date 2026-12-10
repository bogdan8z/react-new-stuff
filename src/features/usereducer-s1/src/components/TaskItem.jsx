import {useState} from 'react';
import './TaskItem.css';

export default function TaskItem({onDelete,onSave,task}){
    const [isEdit, setIsEdit] = useState(false);
    const [changedTaskName, setChangedTaskName] = useState(task.name);

    function handleDelete(){
        if(confirm('Are you sure?'))
        {
            onDelete()
        }
    }

    function handleEdit(){
        setIsEdit(true);
    }

    function handleSave(){
        
        onSave(changedTaskName, task.id)
        setIsEdit(false)
    }

    return(
        <>
            <li key={task.id} className="li-task-item">{task.name}                          
                {isEdit?
                <>
                    <input className="task-name" type="text" 
                        onChange={(ev) => setChangedTaskName(ev.target.value)} 
                        value={changedTaskName} />
                    <button className="save" onClick={() => handleSave()}>Save</button>
                </>
                :
                <button className="edit" onClick={() => handleEdit()}>Edit</button>
                }               
                <button className="delete" onClick={() => handleDelete()}>Delete</button>
            </li> 
        </>
    )
}
