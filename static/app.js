// Get selected bathroom value
function getBathValue() {
  const uiBathrooms = document.getElementsByName("uiBath");
  for (let i = 0; i < uiBathrooms.length; i++) {
    if (uiBathrooms[i].checked) {
      return parseInt(uiBathrooms[i].value);
    }
  }
  return -1; // Invalid value
}

// Get selected BHK value
function getBHKValue() {
  const uiBHK = document.getElementsByName("bhk");
  for (let i = 0; i < uiBHK.length; i++) {
    if (uiBHK[i].checked) {
      return parseInt(uiBHK[i].value);
    }
  }
  return -1; // Invalid value
}

// Called when "Estimate Price" button is clicked
async function onClickedEstimatePrice() {
  console.log("Estimate price button clicked");

  const sqftInput = document.getElementById("uisqft");
  const locationSelect = document.getElementById("uiLocations");
  const estPriceDiv = document.getElementById("uiEstimatePrice");

  const sqft = parseFloat(sqftInput.value);
  const bhk = getBHKValue();
  const bath = getBathValue();
  const location = locationSelect.value;

  if (sqft <= 0 || bhk <= 0 || bath <= 0 || !location) {
    estPriceDiv.innerHTML = `<h2 style="color:red;">Please enter valid values</h2>`;
    return;
  }

  try {
    const response = await fetch("/predict_home_price", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ total_sqft: sqft, bhk: bhk, bath: bath, location: location })
    });

    if (!response.ok) throw new Error("Failed to fetch estimated price");

    const data = await response.json();
    estPriceDiv.innerHTML = `<h2>${data.estimated_price} Lakh</h2>`;
    console.log("Estimated price:", data.estimated_price);
  } catch (err) {
    console.error(err);
    estPriceDiv.innerHTML = `<h2 style="color:red;">Error fetching price</h2>`;
  }
}

// Populate locations on page load
// Populate locations on page load
async function onPageLoad() {
  console.log("Document loaded");

  const locationSelect = document.getElementById("uiLocations");
  locationSelect.innerHTML = `<option disabled selected>Loading locations...</option>`;

  try {
    const response = await fetch("/get_location_names");  // ✅ FIXED
    if (!response.ok) throw new Error("Failed to fetch locations");

    const data = await response.json();

    locationSelect.innerHTML = `<option disabled selected>Select a location</option>`;
    data.locations.forEach(loc => {
      locationSelect.appendChild(new Option(loc, loc));
    });

    console.log("Locations loaded:", data.locations);
  } catch (err) {
    console.error(err);
    locationSelect.innerHTML = `<option disabled selected>Error loading locations</option>`;
  }
}


// Attach onPageLoad to window load event
window.onload = onPageLoad;
