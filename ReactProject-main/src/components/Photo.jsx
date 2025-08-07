import { userContext } from '../App';
import * as DBAPI from '../DBAPI.JS';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { useParams } from 'react-router-dom';
import '../style/Photos.css';


function Photo(props) {
    const { albumId } = useParams();
    const { currentUser } = useContext(userContext);
    const navigate = useNavigate();

    //עידכון תמונה
    const updatePhoto = (event) => {
        event.preventDefault();
        props.setIsUpdate(true);
        props.setCurrentPhoto({albumId:props.albumId, id:props.id, title:props.title, url:props.url, thumbnailUrl:props.thumbnailUrl});   
        navigate(`/user/${currentUser.id}/home/albums/${albumId}/photos/${props.id}/update`)
    }
    
//מחיקת תמונה
        const deletPhoto = (event) => {
          event.preventDefault()
          DBAPI.deleteObject('photos', props.id, () => { props.updateUserPhotosAfterDelete(props.id) })
        }
      


  return (
    <div className="photo-card">
      <h3 className="photo-title">{props.title}</h3>
      <img className="photo-image" src={props.thumbnailUrl} alt={props.title} />
      <button onClick={updatePhoto}>Update</button>
      <button onClick={deletPhoto}>Delete</button>
    </div>
  );
}

export default Photo;
