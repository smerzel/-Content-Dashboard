import React, { useState, useEffect, useContext, useRef } from 'react';
import { useParams } from 'react-router-dom';
import Photo from './Photo';
import { userContext } from '../App';
import * as DBAPI from '../DBAPI.JS';
import '../style/Photos.css';
import { useNavigate } from 'react-router-dom';

function Photos() {
  const limit = 10;
  const { albumId } = useParams();
  const { currentUser } = useContext(userContext);

  const [startCountPhotos, setStartCountPhotos] = useState(0);
  const [albumPhotos, setAlbumPhotos] = useState([]);
  const [isUpdate, setIsUpdate] = useState(false);
  const [isNew, setIsNew] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState(false);
  const [isAllPhotosLoaded, setIsAllPhotosLoaded] = useState(false);

  const titleRef = useRef(null);
  const urlRef = useRef(null);
  const thumbnailUrlRef = useRef(null);
  const navigate = useNavigate();

  // טעינה ראשונית
  useEffect(() => {
    if (currentUser) {
      DBAPI.getObjectsAlbum(albumId, startCountPhotos, limit, (json) => {
        setAlbumPhotos(json);
        if (json.length < limit)
           setIsAllPhotosLoaded(true); 
       });
    }
  }, [currentUser, albumId]);
  


  const loadMorePhotos = (event) => {
    event.preventDefault();
    const newStartCount = startCountPhotos + limit;
    DBAPI.getObjectsAlbum(albumId, newStartCount, limit, (json) => {
      setAlbumPhotos((prevPhotos) => [...prevPhotos, ...json]);
      setStartCountPhotos(newStartCount);
      if (json.length < limit) 
        setIsAllPhotosLoaded(true); 
    });
  };
  


  //עידכון תצוגה אחרי מחיקה
  const updateUserPhotosAfterDelete = (id) => {
    setAlbumPhotos((prevPhoto) => prevPhoto.filter((photo) => photo.id !== id));
  };


  //עידכון תמונה
  const updatePhoto = () => {
    const title = titleRef.current.value;
    const url = urlRef.current.value;
    const thumbnailUrl = thumbnailUrlRef.current.value;

    if (title === '' && url === ' ' && thumbnailUrl === '') {
      alert('אנא הזן פרטים תקנים ');
      return;
    }

    const photoData = {
      albumId: albumId,
      title: title,
      url: url,
      thumbnailUrl: thumbnailUrl
    }

    DBAPI.updateObject('photos', currentPhoto.id, photoData, (updatedAlbum) => {
      setAlbumPhotos((prevPhotos) =>
        prevPhotos.map((photo) =>
          photo.id === updatedAlbum.id ? updatedAlbum : photo
        )
      );
      setIsUpdate(false);
      setCurrentPhoto(null);
    })
            navigate(`/user/${currentUser.id}/home/albums/${albumId}/photos`)
  };


  //תמונה חדשה
  const addNewPhoto = () => {
    const title = titleRef.current.value.trim();
    const url = urlRef.current.value.trim();
    const thumbnailUrl = thumbnailUrlRef.current.value.trim();

    if (title === '' && url === ' ' && thumbnailUrl === '') {
      alert('אנא הזן פרטים תקנים ');
      return;
    }


    const photoData = {
      albumId: albumId.toString(),
      title: title,
      url: url,
      thumbnailUrl: thumbnailUrl
    }


    DBAPI.newObject('photos', photoData, (responsePhotos) => {
      setAlbumPhotos((prevPhotos) => [...prevPhotos, responsePhotos]);
      setIsNew(false);
      titleRef.current.value = '';
    })
            navigate(`/user/${currentUser.id}/home/albums/${albumId}/photos`)
  };



  return (
    <div>
      {!isNew && !isUpdate ? (
        <div className="photos-container">
          <h1>Photos for Album {albumId}</h1>
          <button
            className="page-button"
            onClick={() => {
              setIsNew(true);
              navigate(`/user/${currentUser.id}/home/albums/${albumId}/photos/new`);
            }}
          >
            new photos
          </button>
          <div className="photos-grid">
            {albumPhotos.length > 0 ? (
              albumPhotos.map((photo) => (
                <Photo
                  key={photo.id}
                  id={photo.id}
                  title={photo.title}
                  thumbnailUrl={photo.thumbnailUrl}
                  url={photo.url}
                  updateUserPhotosAfterDelete={updateUserPhotosAfterDelete}
                  setCurrentPhoto={setCurrentPhoto}
                  setIsUpdate={setIsUpdate}
                  className="photo"
                />
              ))
            ) : (
              <p>No photos available for this album.</p>
            )}
          </div>
          {!isAllPhotosLoaded ? (
            <button className="page-button" onClick={loadMorePhotos}>
              load more photos
            </button>
          ) : (
            <p>no more photos </p>
          )}
        </div>
      ) : (
        <div className="newPhotos">
          <h1 className="page-title">{isNew ? 'new photo' : 'update photo'}</h1>
          <input
            type="text"
            placeholder="כותרת התמונה"
            ref={titleRef}
            defaultValue={isUpdate && currentPhoto ? currentPhoto.title : ''}
          />
          <input
            type="text"
            placeholder="קישור"
            ref={urlRef}
            defaultValue={isUpdate && currentPhoto ? currentPhoto.url : ''}
          />
          <input
            type="text"
            placeholder="thumbnailUrl"
            ref={thumbnailUrlRef}
            defaultValue={isUpdate && currentPhoto ? currentPhoto.thumbnailUrl : ''}
          />
          <button onClick={isNew ? addNewPhoto : updatePhoto}>OK</button>
          <button
            onClick={() => {
              setIsNew(false);
              setIsUpdate(false);
              setCurrentPhoto(null);
              navigate(`/user/${currentUser.id}/home/albums/${albumId}/photos`)
            }}
          >
            BACK
          </button>
        </div>
      )}
    </div>
  );
  
}

export default Photos;
