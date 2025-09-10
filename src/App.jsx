import { useEffect, useState } from "react";
import { ClipLoader } from "react-spinners";
import "./App.css";
function App() {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  function getUser() {
    setLoading(true);
     try {
        fetch("https://randomuser.me/api/")
        .then(res=> res.json())
        .then(data=>{
          setUser(data.results[0]);
          setLoading(false);
        })
     } catch (error) {
       console.log(error);
       
     }
   
  }
  useEffect(() => {
    getUser();
  }, []);
  return (
    <div className="body">
      {loading == true && <ClipLoader size={150} color="red"></ClipLoader>}
      {user && (
        <div className="card">
          <h2>Random User Generator</h2>
          <img src={user.picture.large} alt="" className="img" />
          <h3>{user.name.title}{user.name.first} {user.name.last}</h3>
          <p className="email">{user.email}</p>
          <p className="joy">{user.location.city}, {user.location.country}</p>
          <button className="btn" onClick={() => getUser()}>Next User</button>
        </div>
      )}

    </div>
  );
}

export default App;
