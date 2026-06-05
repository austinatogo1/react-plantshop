import { useState, useEffect } from "react";
import Header from "./Header";
import PlantList from "./PlantList";
import NewPlantForm from "./NewPlantForm";
import Search from "./Search";

function App() {
  const [plants, setPlants] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // ── 1. Fetch all plants on page load ──────────────────────────────────────
  useEffect(() => {
    fetch("http://localhost:6001/plants")
      .then((res) => res.json())
      .then((data) => setPlants(data));
  }, []);

  // ── 2. Add a new plant (POST) ─────────────────────────────────────────────
  function handleAddPlant(newPlant) {
    fetch("http://localhost:6001/plants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPlant),
    })
      .then((res) => res.json())
      .then((savedPlant) => setPlants((prev) => [...prev, savedPlant]));
  }

  // ── 3. Toggle sold-out status (PATCH) ─────────────────────────────────────
  function handleToggleSoldOut(targetPlant) {
    fetch(`http://localhost:6001/plants/${targetPlant.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ soldOut: !targetPlant.soldOut }),
    })
      .then((res) => res.json())
      .then((updatedPlant) =>
        setPlants((prev) =>
          prev.map((p) => (p.id === updatedPlant.id ? updatedPlant : p))
        )
      );
  }

  // ── 4. Filter plants by search query ──────────────────────────────────────
  const displayedPlants = plants.filter((plant) =>
    plant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app">
      <Header />
      <NewPlantForm onAddPlant={handleAddPlant} />
      <Search searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <PlantList plants={displayedPlants} onToggleSoldOut={handleToggleSoldOut} />
    </div>
  );
}

export default App;