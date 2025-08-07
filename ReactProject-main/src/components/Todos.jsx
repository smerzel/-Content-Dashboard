import { useState, useEffect, useContext, useRef } from 'react';
import { userContext } from '../App';
import Todo from './Todo';
import '../style/Todo.css';
import * as DBAPI from '../DBAPI.JS';
import { updateObject } from '../DBAPI.JS';
import { useNavigate } from 'react-router-dom';


function Todos() {
  const [userTodos, setUserTodos] = useState([]);
  const [isNew, setIsNew] = useState(false);
  const [isUpdate, setIsUpdate] = useState(false);
  const [currentTodo, setCurrentTodo] = useState(null);
  const { currentUser } = useContext(userContext);

  const titleRef = useRef(null);
  const idSearchRef = useRef(null);
  const titleSearchRef = useRef(null);
  const completedSearchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      DBAPI.getObjects('todos', 'userId', currentUser.id, (json) => { setUserTodos(json); })
    }
  }, [currentUser]);


  //פונקציה לעידכון הרשימה אחרי המחיקה
  const updateUserTodosAfterDelete = (id) => {
    setUserTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };


  //פונקציה לעידכון הרשימה אחרי שינוי המצב
  const updateTodoInState = (id, completed) => {
    setUserTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed } : todo
      )
    );
  };


  //פונקציה לעידכון הרשימה אחרי שינוי הכותרת
  const updateTodoTitle = () => {
    const title = titleRef.current.value.trim();
    if (title === '') {
      alert('אנא הזן כותרת תקינה');
      return;
    }


    const todoData = {
      title: title
    }

    DBAPI.updateObject('todos', currentTodo.id, todoData, (updatedTodo) => {
      setUserTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo.id === updatedTodo.id ? updatedTodo : todo
        )
      );
      setIsUpdate(false);
      setCurrentTodo(null);
    })
    navigate(`/user/${currentUser.id}/home/todos`)
  };


  // פונקציה להוספת משימה חדשה
  const addNewTodo = () => {
    const title = titleRef.current.value.trim();

    if (title === '') {
      alert('אנא הזן כותרת תקינה');
      return;
    }

    const newTodo = {
      userId: currentUser.id,
      title,
      completed: false,
    };

    DBAPI.newObject('todos', newTodo, (responseTodo) => {
      setUserTodos((prevTodos) => [...prevTodos, responseTodo]);
      setIsNew(false);
      titleRef.current.value = '';
    })
    navigate(`/user/${currentUser.id}/home/todos`)
  };

  //מיון משימות
  const todosSelect = (event) => {
    switch (event.target.value) {
      case 'id':
        DBAPI.getObjects('todos', 'userId', currentUser.id, (json) => { setUserTodos(json); })
        break;
      case 'title':
        DBAPI.getSortObjects('todos', currentUser.id, 'title', (json) => { setUserTodos(json); })
        break;
      case 'completed':
        DBAPI.getSortObjects('todos', currentUser.id, 'completed', (json) => { setUserTodos(json); })
        break;
      case 'random':
        DBAPI.getSortObjects('todos', currentUser.id, 'random', (json) => { setUserTodos(json); })
        break;
    }
  }

  //חיפוש משימות
  const todosSearch = (event) => {
    event.preventDefault()
    DBAPI.getFilter('todos',  (json) => { setUserTodos(json); }, 'userId', currentUser.id, 'id', idSearchRef.current.value, 'title', titleSearchRef.current.value, 'completed', completedSearchRef.current.value)
  }


  return (
    <div>
      {!isNew && !isUpdate ? (
        <div className="todos-container">
          <h1 className="page-title">My tasks list</h1>
          <button onClick={() => {setIsNew(true)
          navigate(`/user/${currentUser.id}/home/todos/new`)
          }}>new task</button>
          <select  onChange={todosSelect}>
            <option value="id">id</option>
            <option value="title">alphabet</option>
            <option value="random">randomaly</option>
            <option value="completed">status</option>
          </select>
          <div>
            <input
              type="text"
              placeholder=" search task id"
              ref={idSearchRef}
            />
            <input
              type="text"
              placeholder="search task title "
              ref={titleSearchRef}       
            />
            <input
              type="text"
              placeholder="search completed task"
              ref={completedSearchRef} 
            />
            <button onClick={todosSearch}>OK</button>
          </div>
          <div className="todos-list">
            {userTodos.length > 0 ? (
              userTodos.map((todo) => (
                <Todo
                  key={todo.id}
                  id={todo.id}
                  title={todo.title}
                  completed={todo.completed}
                  updateUserTodosAfterDelete={updateUserTodosAfterDelete}
                  updateTodoInState={updateTodoInState}
                  setIsUpdate={setIsUpdate}
                  setCurrentTodo={setCurrentTodo}
                />
              ))
            ) : (
              <h2>no tasks</h2>
            )}
          </div>
        </div>
      ) : (
        <div className="newTodos">
          <h1 className="page-title">{isNew ? 'new task ' : 'update task '}</h1>
          <input
            type="text"
            placeholder="task title "
            ref={titleRef}
            defaultValue={isUpdate && currentTodo ? currentTodo.title : ''}
          />
          <button onClick={isNew ? addNewTodo : updateTodoTitle}>
            OK
          </button>
          <button onClick={() => { setIsNew(false); setIsUpdate(false); setCurrentTodo(null); navigate(`/user/${currentUser.id}/home/todos`) }}>BACK</button>
        </div>
      )}
    </div>
  );
}


export default Todos;
