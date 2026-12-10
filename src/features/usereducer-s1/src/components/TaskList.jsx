import TaskItem from './TaskItem.jsx'
import './TaskList.css';

export default function TaskList ({onDeleteTask, onSaveTask, tasks})  {    
    
    return(
        <div className="task-list">
            <h1>Task List</h1> 
            {tasks?.length != 0 ? 
            <ul className="task-item">          
                 {tasks.map(ta =>                    
                    <TaskItem 
                        onDelete={() => onDeleteTask(ta.id)} 
                        key={ta.id} 
                        task={ta} 
                        onSave={onSaveTask} />
                )}              
            </ul>
            : 
            <div className="no-tasks">No tasks found!</div>
            }            
        </div>
    )
}
