import { useState } from "react";
import "./App.css";

function App() {
  const sportsPlayers = [
    {
      id: 1,
      name: "Rahul Sharma",
      game: "Badminton",
      location: "Delhi",
      skill: "Intermediate",
    },
    {
      id: 2,
      name: "Priya Singh",
      game: "Chess",
      location: "Mumbai",
      skill: "Advanced",
    },
    {
      id: 3,
      name: "Amit Verma",
      game: "Table Tennis",
      location: "Bangalore",
      skill: "Beginner",
    },
    {
      id: 4,
      name: "Sneha Gupta",
      game: "Badminton",
      location: "Pune",
      skill: "Advanced",
    },
    {
      id: 5,
      name: "Rohit Kumar",
      game: "Carrom",
      location: "Delhi",
      skill: "Intermediate",
    },
    {
      id: 6,
      name: "Anjali Mehta",
      game: "Chess",
      location: "Jaipur",
      skill: "Advanced",
    },
  ];

  const [search, setSearch] = useState("");
  const [players, setPlayers] = useState(sportsPlayers);

  const findPartners = () => {
    const filtered = sportsPlayers.filter((player) =>
      player.game.toLowerCase().includes(search.toLowerCase())
    );

    setPlayers(filtered);
  };

  const sendRequest = (name) => {
    alert(`Request Sent Successfully to ${name}`);
  };

  return (
    <div>
      <nav className="navbar">
        <h2>🏆 Sports Partner Finder</h2>
      </nav>

      <section className="hero">
        <h1>Find Your Perfect Sports Partner</h1>
        <p>
          Connect with nearby players, improve your skills and stay active.
        </p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search Game (Chess, Badminton...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button onClick={findPartners}>
            Find Partner
          </button>
        </div>
      </section>

      <section className="games-section">
        <h2>Popular Games</h2>

        <div className="games">
          <span>🏸 Badminton</span>
          <span>♟ Chess</span>
          <span>🏓 Table Tennis</span>
          <span>🎯 Carrom</span>
          <span>⚽ Football</span>
          <span>🏏 Cricket</span>
        </div>
      </section>

      <section className="stats">
        <div className="stat-card">
          <h2>500+</h2>
          <p>Players</p>
        </div>

        <div className="stat-card">
          <h2>20+</h2>
          <p>Cities</p>
        </div>

        <div className="stat-card">
          <h2>1000+</h2>
          <p>Matches</p>
        </div>
      </section>

      <section className="players-section">
        <h2>Available Sports Partners</h2>

        <div className="cards">
          {players.map((player) => (
            <div className="card" key={player.id}>
              <h3>{player.name}</h3>

              <p><strong>Game:</strong> {player.game}</p>

              <p><strong>Location:</strong> {player.location}</p>

              <p><strong>Skill:</strong> {player.skill}</p>

              <button
                className="request-btn"
                onClick={() => sendRequest(player.name)}
              >
                Send Request
              </button>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <h3>Sports Partner Finder</h3>
        <p>Built using React + Vite</p>
      </footer>
    </div>
  );
}

export default App;