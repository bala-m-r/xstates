import React, { useState, useEffect } from "react";

function App() {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);

  // Fetch countries on component mount
  useEffect(() => {
    setLoadingCountries(true);
    fetch("https://location-selector.labs.crio.do/countries")
      .then((response) => response.json())
      .then((data) => {
        setCountries(Array.isArray(data) ? data : []);
        setLoadingCountries(false);
      })
      .catch((error) => {
        console.error("Error fetching countries:", error);
        setCountries([]);
        setLoadingCountries(false);
      });
  }, []);

  // Fetch states when country is selected
  useEffect(() => {
    if (selectedCountry) {
      setLoadingStates(true);
      setStates([]);
      setCities([]);
      setSelectedState("");
      setSelectedCity("");
      fetch(
        `https://location-selector.labs.crio.do/country=${selectedCountry}/states`
      )
        .then((response) => response.json())
        .then((data) => {
          setStates(Array.isArray(data) ? data : []);
          setLoadingStates(false);
        })
        .catch((error) => {
          console.error("Error fetching states:", error);
          setStates([]);
          setLoadingStates(false);
        });
    } else {
      setStates([]);
      setCities([]);
      setSelectedState("");
      setSelectedCity("");
    }
  }, [selectedCountry]);

  // Fetch cities when state is selected
  useEffect(() => {
    if (selectedState && selectedCountry) {
      setLoadingCities(true);
      setCities([]);
      setSelectedCity("");
      fetch(
        `https://location-selector.labs.crio.do/country=${selectedCountry}/state=${selectedState}/cities`
      )
        .then((response) => response.json())
        .then((data) => {
          setCities(Array.isArray(data) ? data : []);
          setLoadingCities(false);
        })
        .catch((error) => {
          console.error("Error fetching cities:", error);
          setCities([]);
          setLoadingCities(false);
        });
    } else {
      setCities([]);
      setSelectedCity("");
    }
  }, [selectedState, selectedCountry]);

  const handleCountryChange = (e) => {
    setSelectedCountry(e.target.value);
  };

  const handleStateChange = (e) => {
    setSelectedState(e.target.value);
  };

  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
  };

  return (
    <div style={{ display: "flex",  gap: "10px", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <h1>Select Location</h1>
      <div style={{ display: "flex",  gap: "10px" }}>
      <div>
        <label htmlFor="country-select">Select Country: </label>
        <select
          id="country-select"
          value={selectedCountry}
          onChange={handleCountryChange}
          disabled={loadingCountries}>
          <option value="">Select Country</option>
          {Array.isArray(countries) &&
            countries.map((country) => (
              <option
                key={country}
                value={country}>
                {country}
              </option>
            ))}
        </select>
      </div>

      <div>
        <label htmlFor="state-select">Select State: </label>
        <select
          id="state-select"
          value={selectedState}
          onChange={handleStateChange}
          disabled={!selectedCountry || loadingStates}>
          <option value="">Select State</option>
          {Array.isArray(states) &&
            states.map((state) => (
              <option
                key={state}
                value={state}>
                {state}
              </option>
            ))}
        </select>
      </div>

      <div>
        <label htmlFor="city-select">Select City: </label>
        <select
          id="city-select"
          value={selectedCity}
          onChange={handleCityChange}
          disabled={!selectedState || loadingCities}>
          <option value="">Select City</option>
          {Array.isArray(cities) &&
            cities.map((city) => (
              <option
                key={city}
                value={city}>
                {city}
              </option>
            ))}
        </select>
      </div>
      </div>
      

      {selectedCity && selectedState && selectedCountry && (
        <div>
          <p>
            You selected {selectedCity}, {selectedState}, {selectedCountry}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
