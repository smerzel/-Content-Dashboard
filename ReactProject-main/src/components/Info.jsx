import React from 'react';
import { useContext } from 'react';
import { userContext } from '../App';
import '../style/Info.css';

function Info() {

    const { currentUser } = useContext(userContext);

    return (
      <div className="info-container">
    <div>
        <h1>User Details</h1>
        <p><strong>ID:</strong> {currentUser.id}</p>
        <p><strong>Name:</strong> {currentUser.name}</p>
        <p><strong>Username:</strong> {currentUser.username}</p>
        <p><strong>Email:</strong> {currentUser.email}</p>
    </div>
    <div>
        <h2>Address</h2>
        <p><strong>Street:</strong> {currentUser.address.street}</p>
        <p><strong>Suite:</strong> {currentUser.address.suite}</p>
        <p><strong>City:</strong> {currentUser.address.city}</p>
        <p><strong>Zipcode:</strong> {currentUser.address.zipcode}</p>
        <p><strong>Geo:</strong> Lat: {currentUser.address.geo.lat}, Lng: {currentUser.address.geo.lng}</p>
    </div>
    <div>
        <h2>Contact</h2>
        <p><strong>Phone:</strong> {currentUser.phone}</p>
    </div>
    <div>
        <h2>Company</h2>
        <p><strong>Name:</strong> {currentUser.company.name}</p>
        <p><strong>CatchPhrase:</strong> {currentUser.company.catchPhrase}</p>
        <p><strong>BS:</strong> {currentUser.company.bs}</p>
    </div>
</div>

    );
}

export default Info;
