import { useState, useContext, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { userContext } from '../App';
import '../style/Post.css';
import Post from './Post';
import * as DBAPI from '../DBAPI.JS';

function Posts() {
  const { currentUser } = useContext(userContext); // משתמש נוכחי

  const [userPosts, setUserPosts] = useState([]);
  const [isAllPosts, setIsAllPosts] = useState(false);
  const [isNewPost, setIsNewPost] = useState(false);
  const [isUpdate, setIsUpdate] = useState(false);
  const [currentPost, setCurrentPost] = useState(null);
  const [buttonText, setButtonText] = useState("ALL POSTS");
  const titleRef = useRef();
  const bodyRef = useRef();
  const idSearchRef = useRef(null);
  const titleSearchRef = useRef(null);
  const navigate = useNavigate();


  useEffect(() => {
    if (currentUser) {
      DBAPI.getObjects('posts', 'userId', currentUser.id, (json) => { setUserPosts(json) })
    }
  }, [currentUser]);



  //עידכון כל הפוסטים אחרי המחיקה מבחינת תצוגה
  const updateUserPosts = (id) => {
    setUserPosts((prevPosts) => prevPosts.filter((post) => post.id !== id));
  };


  //פונקציה לעידכון הפוסט   
  const updatePosts = () => {
    const title = titleRef.current.value.trim();
    const body = bodyRef.current.value.trim();

    if (!titleRef.current || !bodyRef.current) {
      alert('בעיה בגישה לערכים');
      return;
    }

    const postData = {
      title: title,
      body: body
    }

    DBAPI.updateObject('posts', currentPost.id, postData, (updatedPost) => {
      setUserPosts((prevTodos) =>
        prevTodos.map((post) =>
          post.id === updatedPost.id ? updatedPost : post
        )
      );
      setIsUpdate(false);
      setCurrentPost(null);
    })
    navigate(`/user/${currentUser.id}/home/posts`)
  };


  //הוספת פוסט חדש
  const submitNewPost = (event) => {
    event.preventDefault();
    const title = titleRef.current.value;
    const body = bodyRef.current.value;

    const newPostData = {
      userId: currentUser.id,
      title,
      body,
    };

    DBAPI.newObject('posts', newPostData, (createdPost) => {
      setUserPosts((prevPosts) => [...prevPosts, createdPost]);
      setIsNewPost(false); // חזרה לתצוגת הפוסטים
      setCurrentPost(null)
    })
    navigate(`/user/${currentUser.id}/home/posts`)
  };

  //חיפוש פוסט
  const postSearch = (event) => {
    event.preventDefault();
    if (isAllPosts)
      DBAPI.getFilter('posts', (json) => { setUserPosts(json); }, 'id', idSearchRef.current.value, 'title', titleSearchRef.current.value)
    else
      DBAPI.getFilter('posts', (json) => { setUserPosts(json); }, 'userId', currentUser.id, 'id', idSearchRef.current.value, 'title', titleSearchRef.current.value)

  }



  const allPosts = (event) => {
    event.preventDefault();
    setIsAllPosts(true);
    setButtonText("MY POST");
    DBAPI.getAllObjects('posts', (json) => { setUserPosts(json); }, 'id', idSearchRef.current.value, 'title', titleSearchRef.current.value);
  };

  const myPostos = (event) => {
    event.preventDefault();
    setIsAllPosts(false);
    setButtonText("ALL POSTS");
    DBAPI.getObjects('posts', 'userId', currentUser.id, (json) => { setUserPosts(json) });
  };



  return (
    <div>

      {!isNewPost && !isUpdate ? (
        <div className="posts-container">
          <h1>Posts </h1>
          <button onClick={() => {
            setIsNewPost(true)
            navigate(`/user/${currentUser.id}/home/posts/new`)
          }
          }>new post </button>
          <button onClick={isAllPosts ? myPostos : allPosts}>{buttonText}</button>
          <div>
            <input
              type='text'
              placeholder=" search post id"
              ref={idSearchRef}
            />
            <input
              type="text"
              placeholder="search post title "
              ref={titleSearchRef}
            />
            <button onClick={postSearch}>OK</button>
          </div>

          <div className="posts-list">
            {userPosts.length > 0 ? (
              userPosts.map((post) => (
                <Post key={post.id}
                  title={post.title}
                  id={post.id}
                  body={post.body}
                  userId={post.userId}
                  updateUserPosts={updateUserPosts}
                  setIsUpdate={setIsUpdate}
                  setCurrentPost={setCurrentPost}
                  currentPost={currentPost}
                />
              ))
            ) : (
              <h2>no posts </h2>
            )}
          </div>
        </div>
      ) : (
        <div className="newPost">
          <h1 className="page-title">{isNewPost ? 'new post ' : 'update post '}</h1>
          <input
            type="text"
            placeholder="post title "
            ref={titleRef}
            defaultValue={isUpdate && currentPost ? currentPost.title : ''}
          />
          <input
            type="text"
            placeholder="body post "
            ref={bodyRef}
            defaultValue={isUpdate && currentPost ? currentPost.body : ''}
          />
          <button onClick={isNewPost ? submitNewPost : updatePosts}>
            {isNewPost ? 'new post ' : 'update post '}
          </button>
          <button onClick={() => { setIsNewPost(false); setIsUpdate(false); setCurrentPost(null);  navigate(`/user/${currentUser.id}/home/posts`) }}>BACK</button>
        </div>
      )}
    </div>
  );
}

export default Posts
