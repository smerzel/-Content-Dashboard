import { useState, useContext, useEffect, useRef } from 'react';
import { userContext } from '../App';
import '../style/Post.css';
import Comment from './Comment';
import * as DBAPI from '../DBAPI.JS';
import { Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function Post(props) {
  const { currentUser } = useContext(userContext);
  const [comments, setComments] = useState([]);//מערך של הCOMMENTS
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [isNewCommment, SetIsNewCommment] = useState(false);
  const [isUpdateCommment, SetIsUpdateCommment] = useState(false);
  const [currentCommnt, setCurrentCommnt] = useState(false);

  const [isActive, setIsActive] = useState(false);

  const [isExpandPost, setIsExpandPost] = useState(false);
  const [isSamePost, setIsSamePost] = useState(false);//בדיקה אם הפוסט הוא של המשתמש הפעיל

  const navigate = useNavigate();
  const nameRef = useRef('');
  const bodyRef = useRef('');

  // טעינת תגובות כאשר הפוסט נפתח
  useEffect(() => {
    if (currentUser && props.userId) {
      // המרה למחרוזת
      const postUserId = (props.userId).toString();       // המרה למחרוזת
      if (currentUser.id === postUserId) {
        setIsSamePost(true);
      } else {
        setIsSamePost(false);
      }
    }

    if (isCommentsOpen) {
      DBAPI.getObjects('comments', 'postId', props.id, (json) => {
        setComments(json);
      });
    }
  }, [isCommentsOpen, props.id, currentUser, props.userId]);

  



  //עידכון פוסט
  const postUpdate = () => {
    props.setIsUpdate(true);
    props.setCurrentPost({ id: props.id, title: props.title, body: props.body });
    navigate(`/user/${currentUser.id}/home/posts/${props.id}/update`)
  };


  //מיחקת פוסט
  const postDelete = () => {
    DBAPI.getObjects('comments', 'postId', props.id, (comments) => {
      const deletePromises = comments.map(comment =>
        DBAPI.deleteObject('comments', comment.id)
      );

      Promise.all(deletePromises)
        .then(() => {
          return DBAPI.deleteObject('posts', props.id);
        })
        .then(() => {
          props.updateUserPosts(props.id); // עדכון הרשימה אחרי מחיקת הפוסט
        })
        .catch(error => {
          console.error('שגיאה במחיקת הפוסט או התגובות:', error);
        });
    });
  };


  //עידכון הערות
  const updateComment = () => {
    const name = nameRef.current.value.trim();
    const body = bodyRef.current.value.trim();

    if (!nameRef.current || !bodyRef.current) {
      alert('בעיה בגישה לערכים');
      return;
    }

    const commentData = {
      name: name,
      body: body
    }

    DBAPI.updateObject('comments', currentCommnt.id, commentData, (updatedComment) => {
      setComments((prevComment) =>
        prevComment.map((post) =>
          post.id === updatedComment.id ? updatedComment : post
        )
      );
      SetIsUpdateCommment(false);
      setCurrentCommnt(null);
    })
    navigate(`/user/${currentUser.id}/home/posts/${props.id}/comments`);
  };

  //עידכון תצוגה אחרי מחיקה
  const updateCommentsAfterDelete = (id) => {
    setComments((prevComments) => prevComments.filter((comment) => comment.id !== id));
  };


  //הוספת הערה חדשה
  const addNewComment = (event) => {
    event.preventDefault();
    const name = nameRef.current.value;
    const body = bodyRef.current.value;

    const newCommentData = {
      postId: props.id.toString(),
      name,
      email: currentUser.email,
      body,
    };

    DBAPI.newObject('comments', newCommentData, (createdComment) => {
      setComments((prevPosts) => [...prevPosts, createdComment]);
      SetIsNewCommment(false); // חזרה לתצוגת הפוסטים
      setCurrentCommnt(null)
      
    })
    navigate(`/user/${currentUser.id}/home/posts/${props.id}/comments`);
  };

  //הרחבת פוסט
  const expandPost = (event) => {
    event.preventDefault();
    setIsExpandPost(true);
    props.setCurrentPost({ userId: props.userId, id: props.id, title: props.title, body: props.body });
    setIsActive(true);
    navigate(`/user/${currentUser.id}/home/posts/${props.id}`)
  }

  //כיווץ פוסט
  const shrinkPost = (event) => {
    event.preventDefault();
    setIsExpandPost(false);
    props.setCurrentPost(null);
    setIsCommentsOpen(false);
    setComments([]);
    setIsActive(false);
    navigate(`/user/${currentUser.id}/home/posts`)
  }

  return (
    <div className={`post ${isActive ? 'active' : ''}`}>

      {!isNewCommment && !isUpdateCommment ? (
        <>
          <h2>{props.id}</h2>
          <h2>TITLE: {props.title}</h2>
          {isExpandPost && <h2>BODY: {props.body}</h2>}

          {isSamePost && (<div>
            <button onClick={postUpdate}>Update</button>
            <button onClick={postDelete}>Delete</button>
          </div>)}

          {!isExpandPost ? (
            <button onClick={expandPost}>Expand Post</button>
          ) : (
            <button
              onClick={shrinkPost} > Shrink Post</button>
          )}
          {isExpandPost && !isCommentsOpen && (
            <button onClick={
              () => {
                setIsCommentsOpen(true);
                navigate(`/user/${currentUser.id}/home/posts/${props.id}/comments`);
              }
            }>open comments</button>
          )}
          {isExpandPost && isCommentsOpen && (
            <button onClick={() => {
              setIsCommentsOpen(false)
              navigate(`/user/${currentUser.id}/home/posts/${props.id}`);
            }
            }>close comments </button>
          )}
          {isCommentsOpen &&
            <button onClick={() => 
              {SetIsNewCommment(true)
              navigate(`/user/${currentUser.id}/home/posts/${props.id}/comments/new`)}
            }>add comment</button>
          }
          {isCommentsOpen && (
            <>
              {comments.length > 0 ? (
                comments.map((comment) => (
                  <Comment
                    key={comment.id}
                    id={comment.id}
                    name={comment.name}
                    body={comment.body}
                    email={comment.email}
                    postId={props.id}
                    currentComment={setCurrentCommnt}
                    isUpdateCommment={SetIsUpdateCommment}
                    updateUserComment={updateCommentsAfterDelete}
                  />
                ))
              ) : (
                <h3>no comments</h3>
              )}
            </>
          )}

        </>
      ) : (
        <div className="newComment">
          <h1 className="page-title">
            {isNewCommment ? 'newComment' : 'updatecomment'}
          </h1>
          <input
            type="text"
            placeholder="comment name"
            ref={nameRef}
            defaultValue={isUpdateCommment && currentCommnt ? currentCommnt.name : ''}
          />
          <input
            type="text"
            placeholder="comment body"
            ref={bodyRef}
            defaultValue={isUpdateCommment && currentCommnt ? currentCommnt.body : ''}
          />
          <button onClick={isNewCommment ? addNewComment : updateComment}>
            {isNewCommment ? 'newComment' : 'updatecomment'}
          </button>
        </div>
      )}
    </div>
  );
}

export default Post;
