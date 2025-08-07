import React, { useState, useEffect, useContext, useRef } from 'react';
import * as DBAPI from '../DBAPI.JS';
import Album from './Album';
import { userContext } from '../App';
import '../style/Album.css'
import { useNavigate } from 'react-router-dom';

function Albums() {
  const { currentUser } = useContext(userContext);

  const [userAlbums, setUserAlbums] = useState([]);
  const [isNew, setIsNew] = useState(false);

  const titleRef = useRef(null);
  const idSearchRef = useRef(null);
  const titleSearchRef = useRef(null);
 
  const navigate = useNavigate();

  //טעינה של האלבומים
  useEffect(() => {
    if (currentUser) {
      DBAPI.getObjects('albums', 'userId', currentUser.id, (json) => { setUserAlbums(json); })
    }
  }, [currentUser]);



//הוספת אלבום חדש
  const addNewAlbum = (event) => {
    event.preventDefault();
    const newAlbumTitle = titleRef.current.value;
    if (newAlbumTitle) {
       const newAlbum = {
        userId: currentUser.id,
        title: newAlbumTitle
      };

      DBAPI.newObject('albums', newAlbum, (responseAlbum) => {
        setUserAlbums((prevAlbums) => [...prevAlbums, responseAlbum]);
        setIsNew(false);
        titleRef.current.value = '';
        navigate(`/user/${currentUser.id}/home/albums`)
      })


    }
  }

  //חיפוש אלבום
  const albumSearch = (event) => {
    event.preventDefault()
    DBAPI.getFilter('albums',  (json) => { setUserAlbums(json); }, 'userId', currentUser.id, 'id', idSearchRef.current.value, 'title', titleSearchRef.current.value)
  }



  return (
    <div className="albums-container">
      <button
        onClick={() => {
          setIsNew(true);
          navigate(`/user/${currentUser.id}/home/albums/new`)
        }}
      >
        New Album
      </button>

      {!isNew ? (
        <div className="albums-container">
          <input type="text" placeholder="Search album ID" ref={idSearchRef} />
          <input type="text" placeholder="Search album title" ref={titleSearchRef} />
          <button onClick={albumSearch}>Search</button>
          <div className="albums-list">
          {userAlbums.length > 0 ? (
            userAlbums.map((album) => (
              <Album key={album.id} id={album.id} title={album.title} />
            ))
          ) : (
            <h2>NO ALBUMS</h2>
          )}
          </div>
        </div>
      ) : (
        <div className="new-album">
          <h1 className="page-title">Add a New Album</h1>
          <input type="text" placeholder="Album name" ref={titleRef} />
          <button onClick={addNewAlbum}>Submit</button>
          <button onClick={() => 
          {setIsNew(false)
            navigate(`/user/${currentUser.id}/home/albums`)}
          }>Back</button>
        </div>
      )}
    </div>
  );
}

export default Albums;