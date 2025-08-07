import React from 'react';
import '../style/Todo.css';
import * as DBAPI from '../DBAPI.JS';
import { useNavigate } from 'react-router-dom';
import { userContext } from '../App';
import { useState, useEffect, useContext, useRef } from 'react';


function Todo(props) {
    const { currentUser } = useContext(userContext);
    const navigate = useNavigate();


    // פונקציה לעדכון סטטוס המשימה (הושלמה/לא הושלמה)
    const todoUpdateState = (event) => {
        const updatedStatus = event.target.checked;
        DBAPI.updateObject('todos', props.id, { completed: updatedStatus }, () => {      
            props.updateTodoInState(props.id, updatedStatus);
        })
    };


    // פונקציה שמפעילה מצב עריכה של המשימה
    const initiateTodoUpdate = () => {
        props.setIsUpdate(true);
        props.setCurrentTodo({id: props.id, title:props.title, completed: props.completed});
        navigate(`/user/${currentUser.id}/home/todos/${props.id}/update`)
    };

    // פונקציה למחיקת משימה
    const todoDelete = () => {
        DBAPI.deleteObject('todos', props.id, () => {
            props.updateUserTodosAfterDelete(props.id);
        })
    };


    return (
        <div className="todo-item">
            <h2 className="todo-title">task: {props.title}</h2>
            <p className="todo-id">task id: {props.id}</p>
            <label>
                <input
                    type="checkbox"
                    checked={props.completed}
                    onChange={todoUpdateState}
                />
            </label>
            <button onClick={initiateTodoUpdate}>Update</button>
            <button onClick={todoDelete}>Delete</button>
        </div>
    );
}

export default Todo;

