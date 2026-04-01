const API_BASE = 'https://gateway-it22364388.ambitiousmeadow-e7af242d.southeastasia.azurecontainerapps.io';

async function loadHealth() {
  const output = document.getElementById('output');
  output.textContent = 'Loading...';

  try {
    const res = await fetch(`${API_BASE}/health`);
    const data = await res.json();
    output.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    output.textContent = 'Error: ' + err.message;
  }
}
