import { useState, useEffect } from "react";
import PlantList from "./PlantList";
import Search from "./Search";
import NewPlantForm from "./NewPlantForm";

function PlantPage() {
  // Full list of plants fetched from the backend
  const [plants, setPlants] = useState([]);
 
  // Current text value of the search input
  const [searchQuery, setSearchQuery] = useState("");
 
  // Fetch all plants once when the component mounts
  useEffect(() => {
    fetch("http://localhost:6001/plants")
      .then((res) => res.json())
      .then((data) => setPlants(data));
  }, []); // empty array = run once on mount only
 
  // Called by NewPlantForm after a successful POST
  // Appends the new plant so it renders without a page reload
  function handleAddPlant(newPlant) {
    setPlants((prev) => [...prev, newPlant]);
  }
 
  // Called by PlantCard when the user clicks the stock button
  // Flips inStock locally — NO network request (non-persisting)
  function handleUpdatePlant(updatedPlant) {
    setPlants((prev) =>
      prev.map((p) => (p.id === updatedPlant.id ? updatedPlant : p))
    );
  }
 
  // Filter plants client-side using String.includes()
  // Case-insensitive; empty searchQuery returns all plants
  const filteredPlants = plants.filter((plant) =>
    plant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
 
  return (
    <main>
      {/* Search bar — updates searchQuery on every keystroke */}
      <Search searchQuery={searchQuery} onSearch={setSearchQuery} />
 
      <div>
        {/* Form posts a new plant; callback adds it to state */}
        <NewPlantForm onAddPlant={handleAddPlant} />
 
        {/* List renders the filtered subset */}
        <PlantList plants={filteredPlants} onUpdatePlant={handleUpdatePlant} />
      </div>
    </main>
  );
}
 
export default PlantPage;
 
