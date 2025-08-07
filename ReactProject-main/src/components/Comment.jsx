import { useState, useContext, useEffect, useRef } from 'react';
import { userContext } from '../App';
import '../style/Comment.css';
import * as DBAPI from '../DBAPI.JS';
import { useNavigate } from 'react-router-dom';


function Comment(props) {
  const { currentUser } = useContext(userContext);
  const navigate = useNavigate();
  let isUser=currentUser.email===props.email;

  //עידכון פוסט
  const commentUpdate = () => {
    props.isUpdateCommment(true);
    props.currentComment({ id: props.id, name: props.name, body: props.body });
    navigate(`/user/${currentUser.id}/home/posts/${props.postId}/comments/${props.id}/update`)
  };

//מחיקת פוסט
  const commentDelete = () => {
    DBAPI.deleteObject('comments', props.id, () => {
      props.updateUserComment(props.id);
    });
  };


  return (
    <div className="comment-container">
      <h2><span className="key">id:</span> {props.id}</h2>
      <h2><span className="key">post name:</span> {props.name}</h2>
      <h2><span className="key">email:</span> {props.email}</h2>
      <h2><span className="key">body:</span> {props.body}</h2>

      {isUser &&
        <div>
          <button onClick={commentUpdate}>Update</button>
          <button onClick={commentDelete}>Delete</button>
        </div>

      }

    </div>
  );
}

export default Comment;
