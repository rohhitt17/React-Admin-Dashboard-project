import './App.css';
import { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function App() {
  const moviesData = [
    {
      title: "Inception",
      rating: 8.8,
      img: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"
    },
    {
      title: "Interstellar",
      rating: 8.6,
      img: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
      title: "The Dark Knight",
      rating: 9.0,
      img: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
    },
  ];

  const [page, setPage] = useState("login");
  const [movies, setMovies] = useState(moviesData);
  const [added, setAdded] = useState(0);
  const [deleted, setDeleted] = useState(0);

  const login = (e) => {
    e.preventDefault();
    if (e.target.user.value === 'admin' && e.target.pass.value === 'admin123') {
      setPage('admin');
    } else {
      alert('Invalid Admin Credentials');
    }
  };

  const chartData = {
    labels: ["Total Movies", "Added", "Deleted"],
    datasets: [{
      label: "Movies Status",
      data: [movies.length, added, deleted],
      backgroundColor: ["blue", "green", "yellow"]
    }]
  };

  if (page === 'login') {
    return (
      <div>
        <h2>Admin Page</h2>
        <form onSubmit={login}>
          <input name='user' placeholder='Username' />
          <input name='pass' type='password' placeholder='Password' />
          <button>Login</button>
        </form>
      </div>
    );
  }

  if (page === 'admin') {
    return (
      <div>
        <h1>Admin Panel</h1>
        <div>
          <button onClick={() => setPage("view")}>View Movies</button>

          <button onClick={() => {
            setMovies([...movies, moviesData[0]]);
            setAdded(added + 1);
          }}>
            Add Movie
          </button>

          <button onClick={() => {
            setMovies([]);
            setDeleted(deleted + movies.length);
          }}>
            Delete Movies
          </button>

          <button onClick={() => setPage("login")}>Logout</button>
        </div>

        <div style={{ width: "400px", marginTop: "20px" }}>
          <Bar data={chartData} />
        </div>
      </div>
    );
  }

  if (page === "view") {
    return (
      <div>
        <h2>Movies List</h2>
        {movies.map((movie, index) => (
          <div key={index}>
            <h3>{movie.title}</h3>
            <p>Rating: {movie.rating}</p>
            <img src={movie.img} width="200" />
          </div>
        ))}
        <button onClick={() => setPage("admin")}>Back</button>
      </div>
    );
  }

  return <div className="App"></div>;
}

export default App;