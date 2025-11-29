let username = "";

// LOGIN
function loginUser(event) {
  event.preventDefault();
  username = document.getElementById("username").value.trim();
  if (username !== "") {
    localStorage.setItem("username", username);
    window.location.href = "dashboard.html";
  }
  return false;
}

// ON DASHBOARD LOAD
window.onload = function () {
   const username = localStorage.getItem("username");
  if (username) {
   
    document.getElementById("welcomeMsg").innerText = `Welcome, ${username}!`;

    updateWeatherWidget();
    updateMarketWidget();
  }
  else {
        // If no username found, redirect back to login/create account page
        window.location.href = "f.html";
      }
};

// SHOW SECTION
function showSection(sectionId) {
  document.querySelectorAll(".section").forEach(sec => sec.style.display = "none");
  document.getElementById(sectionId).style.display = "block";
}
const translations = {
  en: {
    welcome: "Welcome, Farmer!",
    pestTitle: "Pest Control",
    pestTips: "1. Crop rotation\n2. Clean fields\n3. Healthy soil\n4. Balanced irrigation\n\nCommon Pests:\nAphids: Use neem oil.\nCaterpillars: Use Bt bio-pesticide.\nWhiteflies: Soap water.\nLocusts: Neem extract.\nFruit Borers: Pheromone traps."
  },
  hi: {
    welcome: "स्वागत है, किसान!",
    pestTitle: "कीट नियंत्रण",
    pestTips: "1. फसल परिवर्तन\n2. खेतों की सफाई\n3. स्वस्थ मिट्टी\n4. संतुलित सिंचाई\n\nसामान्य कीट:\nएफिड्स: नीम का तेल का उपयोग करें।\nकैटरपिलर: बीटी जैव कीटनाशक का उपयोग करें।\nव्हाइटफ्लाई: साबुन का पानी।\nटिड्डियाँ: नीम अर्क।\nफ्रूट बोर्स: फेरोमोन ट्रैप।"
  },
  mr: {
    welcome: "स्वागत आहे, शेतकरी!",
    pestTitle: "कीटक नियंत्रण",
    pestTips: "1. पिकांची फेरफार\n2. शेत साफ करा\n3. निरोगी माती\n4. संतुलित पाणी पुरवठा\n\nसामान्य कीटक:\nएफिड्स: नीम तेल वापरा.\nकॅटरपिलर: Bt जैव कीटकनाशक वापरा.\nव्हाइटफ्लाई: साबण पाणी.\nकोळी: नीम अर्क.\nफळ बोर्स: फेरोमोन ट्रॅप."
  },
  pa: {
    welcome: "ਸੁਆਗਤ ਹੈ, ਕਿਸਾਨ!",
    pestTitle: "ਕੀੜੇ ਕੰਟਰੋਲ",
    pestTips: "1. ਫਸਲ ਚੱਕਰ\n2. ਖੇਤ ਸਾਫ ਕਰੋ\n3. ਸਿਹਤਮੰਦ ਮਿੱਟੀ\n4. ਸੰਤੁਲਿਤ ਸਿੰਚਾਈ\n\nਆਮ ਕੀੜੇ:\nਐਫਿਡਸ: ਨੀਮ ਤੇਲ ਵਰਤੋ।\nਕੈਟਰਪਿਲਰ: Bt ਬਾਇਓ-ਕੀਟਨਾਸ਼ਕ ਵਰਤੋਂ।\nਵਾਈਟਫਲਾਈ: ਸਾਬਣ ਪਾਣੀ।\nਟਿਡਲੀ: ਨੀਮ ਸਾਰ\nਫਲ ਬੋਰ: ਫੇਰੋਮੋਨ ਟਰੈਪ।"
  }
};

// AI RESPONSE (Dummy)
function getAIResponse() {
  const query = document.getElementById("farmerQuery").value.trim();
  const responseBox = document.getElementById("aiResponse");
  if (query === "") {
    responseBox.innerText = "⚠ Please enter your query.";
    return;
  }
  responseBox.innerText = `🤖 Advice for "${query}": Ensure proper irrigation and use organic fertilizers.`;
}

// PROFILE MODAL
function openProfile() {
  document.getElementById("profileModal").style.display = "flex";
  document.getElementById("profileName").value = username;
}
function closeProfile() {
  document.getElementById("profileModal").style.display = "none";
}
function saveProfile() {
  const newName = document.getElementById("profileName").value.trim();
  if (newName !== "") {
    username = newName;
    localStorage.setItem("username", username);
    document.getElementById("welcomeMsg").innerText = `Welcome, ${username}!`;
  }
  closeProfile();
}

// LOGOUT
function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

// LANGUAGE SWITCH
function changeLanguage() {
  const lang = document.getElementById("languageSelect").value;
  localStorage.setItem("language", lang);
  alert("Language switched to: " + lang);
}

/* ====== LIVE WEATHER (Open-Meteo) ====== */
async function fetchWeather(lat, lon) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
    const resp = await fetch(url);
    const data = await resp.json();
    return data.current_weather;
  } catch (err) {
    console.error("Weather API error:", err);
    return null;
  }
}

async function updateWeatherWidget() {
  const lat = 28.61, lon = 77.23; // Delhi coords
  const w = await fetchWeather(lat, lon);
  if (w) {
    document.getElementById("weatherTitleWidget").innerText = `🌦 Weather (${w.temperature}°C)`;
    document.getElementById("weatherTextWidget").innerText =
      `Wind: ${w.windspeed} km/h, Direction: ${w.winddirection}°`;
  } else {
    document.getElementById("weatherTextWidget").innerText = "Could not fetch weather.";
  }
}

/* ====== MARKET PRICES (Dummy Example) ====== */
async function updateMarketWidget() {
  try {
    // Example: Static demo (replace with API call to data.gov.in)
    const commodity = "Wheat";
    const modal_price = 2100;
    const market = "Delhi Mandi";

    document.getElementById("marketTitleWidget").innerText = `💰 Market Price: ${commodity}`;
    document.getElementById("marketTextWidget").innerText =
      `Modal Price: ₹${modal_price} /quintal, Market: ${market}`;
  } catch (err) {
    document.getElementById("marketTextWidget").innerText = "Could not fetch market data.";
  }
}
function showInfo(crop) {
  const info = cropData[crop];
  document.getElementById('crop-info').innerHTML = `
    <h2>${crop}</h2>
    <p><strong>Price:</strong> ${info.price}</p>
    <p><strong>Government Subsidy/MSP:</strong> ${info.subsidy}</p>
    <p><strong>Tips:</strong> ${info.tips}</p>
  `;
}

