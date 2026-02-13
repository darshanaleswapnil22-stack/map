const indiaData = [
  { name: "Jammu and Kashmir", x: 34, y: 13, cities: [{ name: "Srinagar", population: "1,236,829", x: 33, y: 11 }, { name: "Jammu", population: "502,197", x: 37, y: 15 }] },
  { name: "Ladakh", x: 43, y: 10, cities: [{ name: "Leh", population: "30,870", x: 43, y: 9 }, { name: "Kargil", population: "16,338", x: 40, y: 11 }] },
  { name: "Himachal Pradesh", x: 41, y: 18, cities: [{ name: "Shimla", population: "169,578", x: 42, y: 18 }, { name: "Dharamshala", population: "53,543", x: 39, y: 17 }] },
  { name: "Punjab", x: 35, y: 21, cities: [{ name: "Ludhiana", population: "1,618,879", x: 34, y: 21 }, { name: "Amritsar", population: "1,132,761", x: 32, y: 20 }] },
  { name: "Haryana", x: 38, y: 24, cities: [{ name: "Gurugram", population: "876,969", x: 39, y: 25 }, { name: "Faridabad", population: "1,414,050", x: 40, y: 26 }] },
  { name: "Delhi", x: 41, y: 24, cities: [{ name: "New Delhi", population: "257,803", x: 41, y: 24 }, { name: "Delhi", population: "16,787,941", x: 41.5, y: 24.5 }] },
  { name: "Uttarakhand", x: 45, y: 21, cities: [{ name: "Dehradun", population: "578,420", x: 44, y: 21 }, { name: "Haridwar", population: "231,338", x: 45, y: 22 }] },
  { name: "Rajasthan", x: 30, y: 30, cities: [{ name: "Jaipur", population: "3,046,163", x: 31, y: 29 }, { name: "Jodhpur", population: "1,138,300", x: 28, y: 31 }, { name: "Udaipur", population: "451,100", x: 30, y: 34 }] },
  { name: "Uttar Pradesh", x: 47, y: 30, cities: [{ name: "Lucknow", population: "2,817,105", x: 46, y: 29 }, { name: "Kanpur", population: "2,767,031", x: 45, y: 31 }, { name: "Varanasi", population: "1,201,815", x: 51, y: 31 }] },
  { name: "Bihar", x: 56, y: 30, cities: [{ name: "Patna", population: "1,683,200", x: 56, y: 30 }, { name: "Gaya", population: "474,093", x: 57, y: 32 }] },
  { name: "Sikkim", x: 64, y: 24, cities: [{ name: "Gangtok", population: "100,286", x: 64, y: 24 }, { name: "Namchi", population: "12,194", x: 64, y: 26 }] },
  { name: "Arunachal Pradesh", x: 74, y: 24, cities: [{ name: "Itanagar", population: "59,490", x: 74, y: 24 }, { name: "Tawang", population: "11,202", x: 72, y: 22 }] },
  { name: "Assam", x: 69, y: 30, cities: [{ name: "Guwahati", population: "963,429", x: 68, y: 30 }, { name: "Dibrugarh", population: "154,296", x: 72, y: 30 }] },
  { name: "Nagaland", x: 73, y: 33, cities: [{ name: "Kohima", population: "99,039", x: 73, y: 33 }, { name: "Dimapur", population: "122,834", x: 72, y: 34 }] },
  { name: "Manipur", x: 74, y: 37, cities: [{ name: "Imphal", population: "264,986", x: 74, y: 37 }, { name: "Thoubal", population: "46,478", x: 75, y: 38 }] },
  { name: "Mizoram", x: 70, y: 40, cities: [{ name: "Aizawl", population: "293,416", x: 70, y: 40 }, { name: "Lunglei", population: "57,011", x: 71, y: 42 }] },
  { name: "Tripura", x: 67, y: 38, cities: [{ name: "Agartala", population: "399,688", x: 67, y: 38 }, { name: "Udaipur (TR)", population: "32,886", x: 68, y: 39 }] },
  { name: "Meghalaya", x: 66, y: 32, cities: [{ name: "Shillong", population: "143,229", x: 66, y: 32 }, { name: "Tura", population: "74,858", x: 64, y: 32 }] },
  { name: "West Bengal", x: 60, y: 35, cities: [{ name: "Kolkata", population: "4,496,694", x: 59, y: 36 }, { name: "Siliguri", population: "705,579", x: 60, y: 30 }] },
  { name: "Jharkhand", x: 54, y: 36, cities: [{ name: "Ranchi", population: "1,456,528", x: 54, y: 36 }, { name: "Jamshedpur", population: "1,337,131", x: 55, y: 38 }] },
  { name: "Odisha", x: 53, y: 42, cities: [{ name: "Bhubaneswar", population: "881,988", x: 53, y: 42 }, { name: "Cuttack", population: "606,007", x: 54, y: 42 }] },
  { name: "Chhattisgarh", x: 48, y: 39, cities: [{ name: "Raipur", population: "1,010,087", x: 48, y: 39 }, { name: "Bhilai", population: "625,700", x: 47, y: 40 }] },
  { name: "Madhya Pradesh", x: 41, y: 38, cities: [{ name: "Bhopal", population: "1,798,218", x: 42, y: 37 }, { name: "Indore", population: "1,964,086", x: 38, y: 39 }, { name: "Gwalior", population: "1,069,276", x: 43, y: 34 }] },
  { name: "Gujarat", x: 27, y: 39, cities: [{ name: "Ahmedabad", population: "5,570,585", x: 28, y: 38 }, { name: "Surat", population: "4,467,797", x: 30, y: 42 }, { name: "Vadodara", population: "2,065,771", x: 30, y: 39 }] },
  { name: "Maharashtra", x: 36, y: 47, cities: [{ name: "Mumbai", population: "12,442,373", x: 33, y: 49 }, { name: "Pune", population: "3,124,458", x: 36, y: 47 }, { name: "Nagpur", population: "2,405,665", x: 41, y: 45 }] },
  { name: "Goa", x: 32, y: 52, cities: [{ name: "Panaji", population: "114,405", x: 32, y: 52 }, { name: "Margao", population: "87,650", x: 33, y: 53 }] },
  { name: "Telangana", x: 44, y: 48, cities: [{ name: "Hyderabad", population: "6,993,262", x: 44, y: 48 }, { name: "Warangal", population: "811,844", x: 45, y: 47 }] },
  { name: "Andhra Pradesh", x: 48, y: 52, cities: [{ name: "Visakhapatnam", population: "2,035,922", x: 51, y: 49 }, { name: "Vijayawada", population: "1,491,202", x: 48, y: 51 }, { name: "Tirupati", population: "459,985", x: 47, y: 55 }] },
  { name: "Karnataka", x: 39, y: 56, cities: [{ name: "Bengaluru", population: "8,443,675", x: 40, y: 56 }, { name: "Mysuru", population: "920,550", x: 38, y: 58 }, { name: "Mangaluru", population: "623,841", x: 35, y: 57 }] },
  { name: "Tamil Nadu", x: 43, y: 64, cities: [{ name: "Chennai", population: "7,088,000", x: 45, y: 61 }, { name: "Coimbatore", population: "1,050,721", x: 41, y: 63 }, { name: "Madurai", population: "1,017,865", x: 43, y: 66 }] },
  { name: "Kerala", x: 35, y: 64, cities: [{ name: "Thiruvananthapuram", population: "957,730", x: 36, y: 67 }, { name: "Kochi", population: "677,381", x: 35, y: 63 }, { name: "Kozhikode", population: "609,224", x: 34, y: 60 }] },
  { name: "Puducherry", x: 45, y: 63, cities: [{ name: "Puducherry", population: "244,377", x: 45, y: 63 }, { name: "Karaikal", population: "86,838", x: 46, y: 64 }] },
  { name: "Andaman and Nicobar Islands", x: 66, y: 73, cities: [{ name: "Port Blair", population: "100,608", x: 66, y: 73 }, { name: "Havelock", population: "6,354", x: 67, y: 75 }] },
  { name: "Lakshadweep", x: 22, y: 63, cities: [{ name: "Kavaratti", population: "11,210", x: 22, y: 63 }, { name: "Agatti", population: "7,560", x: 23, y: 62 }] },
  { name: "Chandigarh", x: 37, y: 20, cities: [{ name: "Chandigarh", population: "1,055,450", x: 37, y: 20 }, { name: "Manimajra", population: "37,000", x: 38, y: 20.5 }] },
  { name: "Dadra and Nagar Haveli and Daman and Diu", x: 30, y: 45, cities: [{ name: "Daman", population: "44,000", x: 30, y: 45 }, { name: "Silvassa", population: "98,265", x: 31, y: 44 }] }
];

const mapEl = document.getElementById("map");
const selectedStateEl = document.getElementById("selected-state");
const selectedCityEl = document.getElementById("selected-city");

const renderStatePins = () => {
  indiaData.forEach((state) => {
    const pin = document.createElement("button");
    pin.className = "pin state-pin";
    pin.style.left = `${state.x}%`;
    pin.style.top = `${state.y}%`;
    pin.title = state.name;
    pin.setAttribute("aria-label", state.name);
    pin.addEventListener("click", () => selectState(state.name));

    const label = document.createElement("span");
    label.className = "label";
    label.style.left = `${state.x}%`;
    label.style.top = `${state.y + 1.8}%`;
    label.textContent = state.name;

    mapEl.appendChild(pin);
    mapEl.appendChild(label);
  });
};

const clearCityPins = () => {
  mapEl.querySelectorAll(".city-pin, .city-label").forEach((item) => item.remove());
};

const selectState = (stateName) => {
  const state = indiaData.find((item) => item.name === stateName);
  if (!state) return;

  selectedStateEl.textContent = `${state.name} (${state.cities.length} cities shown)`;
  selectedCityEl.textContent = "Click a city marker to see its population.";

  mapEl.querySelectorAll(".state-pin").forEach((pin) => pin.classList.remove("active"));
  const matchingPin = [...mapEl.querySelectorAll(".state-pin")].find((pin) => pin.title === state.name);
  if (matchingPin) matchingPin.classList.add("active");

  clearCityPins();

  state.cities.forEach((city) => {
    const cityPin = document.createElement("button");
    cityPin.className = "pin city-pin";
    cityPin.style.left = `${city.x}%`;
    cityPin.style.top = `${city.y}%`;
    cityPin.title = city.name;
    cityPin.setAttribute("aria-label", `${city.name}, population ${city.population}`);
    cityPin.addEventListener("click", () => {
      selectedCityEl.textContent = `${city.name} — Population: ${city.population}`;
    });

    const cityLabel = document.createElement("span");
    cityLabel.className = "label city-label";
    cityLabel.style.left = `${city.x}%`;
    cityLabel.style.top = `${city.y + 1.4}%`;
    cityLabel.textContent = city.name;

    mapEl.appendChild(cityPin);
    mapEl.appendChild(cityLabel);
  });
};

renderStatePins();
