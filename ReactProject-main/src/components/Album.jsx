import React from 'react';
import * as DBAPI from '../DBAPI.JS';
import { Link } from 'react-router-dom';
import { userContext } from '../App';
import '../style/Album.css'
import { useState, useContext, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

function Album(props) {

  const { currentUser } = useContext(userContext);
  const navigate = useNavigate();

    return (
        <div className="album-item">
            <h2>{props.id}</h2>
            <h2>
                <Link to={`/user/${currentUser.id}/home/albums/${props.id}/photos`}>
                    {props.title}
                </Link>

            </h2>
        </div>
    );
}

export default Album;

