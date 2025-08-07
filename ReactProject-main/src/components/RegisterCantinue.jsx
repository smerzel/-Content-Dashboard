import { useRef, useContext } from 'react';
import App from '../App';
import { userContext } from '../App';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import * as DBAPI from '../DBAPI.JS';
import '../style/RegisterCantinue.css';

function RegisterCantinue() {
  const { currentUser, setCurrentUser } = useContext(userContext);
  const location = useLocation();
  const userLocation = location.state || {};

  const nameRef = useRef();
  const emailRef = useRef();
  const streetRef = useRef();
  const suiteRef = useRef();
  const cityRef = useRef();
  const zipcodeRef = useRef();
  const geoLatRef = useRef();
  const geoLngRef = useRef();
  const phoneRef = useRef();
  const companyNameRef = useRef();
  const catchPhraseRef = useRef();
  const bsRef = useRef();


  const navigate = useNavigate();

  const RegisterCantinueConfrim = async (event) => {
    event.preventDefault();

    const userName = userLocation.username;
    const password = userLocation.password;


    const name = nameRef.current.value;
    const email = emailRef.current.value;
    const street = streetRef.current.value;
    const suite = suiteRef.current.value;
    const city = cityRef.current.value;
    const zipcode = zipcodeRef.current.value;
    const geoLat = geoLatRef.current.value;
    const geoLng = geoLngRef.current.value;
    const phone = phoneRef.current.value;
    const companyName = companyNameRef.current.value;
    const catchPhrase = catchPhraseRef.current.value;
    const bs = bsRef.current.value;

    const newUserObject = {
      name: name,
      userName: userName,
      email: email,
      address: {
        street: street,
        suite: suite,
        city: city,
        zipcode: zipcode,
        geo: {
          lat: geoLat,
          lng: geoLng,
        },
      },
      phone: phone,
      website: password,
      company: {
        name: companyName,
        catchPhrase: catchPhrase,
        bs: bs,
      },
    };

    DBAPI.newObject('users', newUserObject, (json) => {
      delete json.website
      localStorage.setItem("currentUser", JSON.stringify(json));
      console.log(json);
      setCurrentUser(json)
      navigate(`/user/${json.id}/home`)

    })

  }


  return (
    <>
      <form action="">
        <div>
          <h2>User Details</h2>
          <input
            id="name"
            type="text"
            placeholder="Name"
            ref={nameRef}
            required
          />
          <input
            id="email"
            type="email"
            placeholder="Email"
            ref={emailRef}
            required
          />
          <input
            id="street"
            type="text"
            placeholder="Street"
            ref={streetRef}
            required
          />
          <input
            id="suite"
            type="text"
            placeholder="Suite"
            ref={suiteRef}
            required
          />
          <input
            id="city"
            type="text"
            placeholder="City"
            ref={cityRef}
            required
          />
          <input
            id="zipcode"
            type="text"
            placeholder="Zipcode"
            ref={zipcodeRef}
            required
          />
          <div>
            <h3>Geo Details</h3>
            <input
              id="geoLat"
              type="text"
              placeholder="Latitude"
              ref={geoLatRef}
              required
            />
            <input
              id="geoLng"
              type="text"
              placeholder="Longitude"
              ref={geoLngRef}
              required
            />
          </div>
          <input
            id="phone"
            type="text"
            placeholder="Phone"
            ref={phoneRef}
            required
          />
          <input
            id="companyName"
            type="text"
            placeholder="Company Name"
            ref={companyNameRef}
            required
          />
          <input
            id="catchPhrase"
            type="text"
            placeholder="Catch Phrase"
            ref={catchPhraseRef}
            required
          />
          <input
            id="bs"
            type="text"
            placeholder="BS"
            ref={bsRef}
            required
          />

          <button onClick={RegisterCantinueConfrim}>OK</button>
          <button
            type="button"
            className="signup-button"
            onClick={() => navigate('/register')}
          >
            sign up
          </button>
        </div>
      </form>
    </>
  );

}

export default RegisterCantinue;
