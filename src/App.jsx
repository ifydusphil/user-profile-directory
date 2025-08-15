import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";

export default function App() {
  // ---------- STATE VARIABLES ----------
  const [users, setUsers] = useState([]);            // stores all users from API
  const [search, setSearch] = useState("");          // stores search text
  const [loading, setLoading] = useState(true);      // tracks loading state
  const [error, setError] = useState("");            // stores error message (if API fails)
  const [selectedCity, setSelectedCity] = useState("");        // filter: selected city
  const [selectedCompany, setSelectedCompany] = useState("");  // filter: selected company

  // ---------- FETCH DATA FROM API ----------
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch users"); // handle bad response
        return res.json(); // convert to JSON
      })
      .then((data) => {
        setUsers(data);    // save users in state
        setLoading(false); // stop loading spinner
      })
      .catch((err) => {
        setError(err.message); // save error message
        setLoading(false);     // stop loading spinner
      });
  }, []);

  // ---------- UNIQUE FILTER OPTIONS ----------
  const cities = [...new Set(users.map((u) => u.address.city))];       // list of unique cities
  const companies = [...new Set(users.map((u) => u.company.name))];    // list of unique companies

  // ---------- FILTER USERS ----------
  const filteredUsers = users.filter((u) => {
    // search: matches name OR username
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.username.toLowerCase().includes(search.toLowerCase());

    // filter: matches city (or all if not selected)
    const matchesCity = selectedCity ? u.address.city === selectedCity : true;

    // filter: matches company (or all if not selected)
    const matchesCompany = selectedCompany ? u.company.name === selectedCompany : true;

    return matchesSearch && matchesCity && matchesCompany;
  });

  // ---------- UI ----------
  return (
    // Wrapper with dark background applied
    <div className="bg-gray-900 min-h-screen w-full px-24 py-4">
      
      {/* HEADER */}
      <div className="flex justify-between items-center py-4">
        <h1 className="text-3xl font-bold text-white">
          User Profile Directory
        </h1>
      </div>

      {/* SEARCH AND FILTER CONTROLS */}
      <div className="grid gap-4 sm:grid-cols-3 mb-4">
        {/* Search box */}
        <input
          type="text"
          placeholder="Search by name..."
          className="border border-gray-600 rounded px-3 py-2 w-full bg-gray-800 text-white"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* City filter */}
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="border border-gray-600 rounded px-3 py-2 w-full bg-gray-800 text-white"
        >
          <option value="">All Cities</option>
          {cities.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>

        {/* Company filter */}
        <select
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
          className="border border-gray-600 rounded px-3 py-2 w-full bg-gray-800 text-white"
        >
          <option value="">All Companies</option>
          {companies.map((company) => (
            <option key={company} value={company}>{company}</option>
          ))}
        </select>
      </div>

      {/* MAIN CONTENT: LOADING / ERROR / CARDS */}
      {loading ? (
        // Show spinner while data is loading
        <div className="flex justify-center items-center my-6">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-white"></div>
        </div>
      ) : error ? (
        // Show error if API fails
        <div className="text-red-400 text-center">{error}</div>
      ) : (
        // Show user cards in responsive grid
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 w-full">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}
