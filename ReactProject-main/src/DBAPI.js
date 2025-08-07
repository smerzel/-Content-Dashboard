export function getUser() {
  const user = localStorage.getItem("currentUser");
  if (user) {
    return JSON.parse(user);  
  }
  return null;
}

export function newObject(type, object, manageApiObject) {
  fetch(`http://localhost:3000/${type}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(object),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("שגיאה בהוספה לשרת");
      }
      return response.json(); 
    })
    .then((response) => {
      manageApiObject(response); 
    })
    .catch((error) => {
      console.error('שגיאה בהוספת אוביקט:', error);
    });
}


export function updateObject(type, id, updateValue, manageApiObject) {
  console.log(`http://localhost:3000/${type}/${id}`);

  fetch(`http://localhost:3000/${type}/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(
      updateValue
    ),
    headers: {
      'Content-type': 'application/json; charset=UTF-8',
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("שגיאה בעדכון בשרת");
      }
      return response.json(); 
    })
    .then((updated) => {
      manageApiObject(updated); 
    })
    .catch((error) => {
      console.error('שגיאה בעדכון האוביקט:', error); 
    });
}



export function deleteObject(type, id, manageApiObject) {
  fetch(`http://localhost:3000/${type}/${id}`,
    { method: 'DELETE' })
    .then(() => {
      manageApiObject();
    })
    .catch((error) => console.error("שגיאה במחיקת האוביקט:", error));
}




export function getObjects(type, idType, idValue, manageApiObject) {
  fetch(`http://localhost:3000/${type}?${idType}=${idValue}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("שגיאה בשרת");
      }
      return response.json();
    })
    .then((json) => {
      manageApiObject(json);
    })
    .catch((error) => {
      console.error("שגיאה בחיבור:", error);
    });
}


export function getAllObjects(type, manageApiObject,) {
  fetch(`http://localhost:3000/${type}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("שגיאה בשרת");
      }
      return response.json(); 
    })
    .then((json) => {

      manageApiObject(json); 
    }
    )
    .catch((error) => {
      console.error("שגיאה בחיבור:", error); 
    });
}


export function getSortObjects(type, userId, sortValue, manageApiObject) {

fetch(`http://localhost:3000/${type}?userId=${userId}&_sort=${sortValue}`)
  .then((response) => {
    if (!response.ok) {
      throw new Error("שגיאה בשרת");
    }
    return response.json(); 
  })
  .then((json) => {
    if (sortValue === "random") {
      const shuffledJson = json.sort(() => Math.random() - 0.5); 
      manageApiObject(shuffledJson);
    } else {
      manageApiObject(json); 
    }
  })
  .catch((error) => {
    console.error("שגיאה בחיבור:", error); 
  });
}



export function getFilter(type,manageApiObject, filterOptions1='', filterValue1='', filterOptions2 = '', filterValue2 = '', filterOptions3 = '', filterValue3 = '', filterOptions4 = '', filterValue4 = '') {
  // יצירת מערך של פרמטרים לא ריקים
  const queryParams = [];

  queryParams.push(`${filterOptions1}=${filterValue1}`);

  if (filterOptions2 && filterValue2) {
    queryParams.push(`${filterOptions2}=${filterValue2}`);
  }
  if (filterOptions3 && filterValue3) {
    queryParams.push(`${filterOptions3}=${filterValue3}`);
  }
  if (filterOptions4 && filterValue4) {
    queryParams.push(`${filterOptions4}=${filterValue4}`);
  }
  console.log('queryParams after push:', queryParams);
  // בניית ה-URL
  const queryString = queryParams.length > 0 ? `?${queryParams.join('&&')}` : '';


  console.log('queryString:', queryString);

  fetch(`http://localhost:3000/${type}${queryString}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("שגיאה בשרת");
      }
      return response.json();
    })
    .then((json) => {
      manageApiObject(json);
    })
    .catch((error) => {
      console.error("שגיאה בחיבור:", error);
    });
}



export function getObjectsAlbum(albumId, start, limit, manageApiObject) {
  fetch(`http://localhost:3000/photos?albumId=${albumId}&_start=${start}&_limit=${limit}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Server error');
      }
      return response.json();
    })
    .then((json) => manageApiObject(json))
    .catch((error) => {
      console.error('Fetch error:', error);
    });
}


