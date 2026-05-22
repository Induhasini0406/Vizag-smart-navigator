import { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap
} from "react-leaflet";
import busNetwork, { places,placeCoords } from "./data/routes";
function FitBounds({ path }) {
  const map = useMap();

  useEffect(() => {
    if (path.length > 1) {
      map.fitBounds(path, { padding: [50, 50] });
    }
  }, [path, map]);

  return null;
}
function App() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [result, setResult] = useState("");
  const [path, setPath] = useState([]);
  const [loading, setLoading] = useState(false);
const normalize = (text) =>
  text.toLowerCase().replace(/\s+/g, "").trim();
const swapLocations = () => {
  setSource(destination);
  setDestination(source);
};
 const searchRoute = () => {
  if (normalize(source) === normalize(destination)) {
  alert("Source and Destination cannot be same");
  setLoading(false);
  return;
}
  setLoading(true);

  setTimeout(() => {
    const from = source;
    const to = normalize(destination);

    const sourceData = busNetwork[from] || [];

    const directRoutes = (Array.isArray(sourceData) ? sourceData : []).filter((route) =>
      normalize(route.to).includes(to)
    );

    let results = directRoutes;
    const visited = new Set();
const queue = [
  {
    current: source,
    path: [],
    buses: [],
    totalTime: 0
  }
];

let foundRoutes = [];

while (queue.length > 0) {
  const node = queue.shift();

  if (normalize(node.current) === to) {
    foundRoutes.push(node);
    continue;
  }

  if (visited.has(node.current)) continue;

  visited.add(node.current);

  const nextRoutes = busNetwork[node.current] || [];

  nextRoutes.forEach((route) => {
    queue.push({
      current: route.to,
      path: [...node.path, route.to],
      buses: [...node.buses, route.bus],
      totalTime: node.totalTime + route.time
    });
  });
}
if (foundRoutes.length > 0) {
  foundRoutes.sort((a, b) => a.totalTime - b.totalTime);

  setResult(foundRoutes);

  const selectedPath = [
    placeCoords[source],
    ...foundRoutes[0].path.map((place) => placeCoords[place])
  ];

  setPath(selectedPath);
} else {
  setResult([]);
  setPath([]);
}

    // INDIRECT ROUTES
    
setLoading(false);

  }, 500);
};
const filteredSourceSuggestions = places.filter((place) =>
  place.toLowerCase().includes(source.toLowerCase())
);

const filteredDestinationSuggestions = places.filter((place) =>
  place.toLowerCase().includes(destination.toLowerCase())
);
  
  return (
  <div
  style={{
    padding: "20px",
    fontFamily: "Arial",
    backgroundImage:
  "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('/background.jpg')",
backgroundSize: "cover",
backgroundPosition: "center",
backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  }}
>
    
<h1
  style={{
    color: "white",
    fontSize: "42px",
    fontWeight: "bold",
    marginBottom: "8px",
    textAlign: "center",
    letterSpacing: "1px",
    textShadow: "0 4px 10px rgba(0,0,0,0.3)",
    animation: "fadeIn 1s ease"
  }}
>
  🚍 Vizag Smart Navigator
</h1>
   <p
  style={{
    color: "#dbeafe",
    marginBottom: "25px",
    textAlign: "center",
    fontSize: "16px",
    maxWidth: "500px",
    lineHeight: "1.5"
  }}
>
  Discover smart RTC bus navigation across Visakhapatnam with interactive maps,
  route suggestions, and easy travel planning.
</p>

    <div
  style={{
    marginTop: "20px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    padding: "25px",
    borderRadius: "20px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
    border: "1px solid rgba(255,255,255,0.2)",
    transition: "0.3s"
  }}
>
      
      <input
        placeholder="Enter Source"
        value={source}
        onChange={(e) => setSource(e.target.value)}
       style={{
  display: "block",
  marginBottom: "12px",
  padding: "14px",
  width: "100%",
  border: "none",
  borderRadius: "10px",
  outline: "none",
  fontSize: "15px",
  background: "rgba(255,255,255,0.9)",
  transition: "0.3s",
  boxSizing: "border-box"
}}
      />
      {source && filteredSourceSuggestions.length > 0 && (
  <div
  style={{
    background: "white",
    width: "100%",
    borderRadius: "6px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    maxHeight: "150px",
    overflowY: "auto",
    marginBottom: "10px"
  }}
>
    {filteredSourceSuggestions.map((place, index) => (
      <div
        key={index}
        onClick={() => {
  setSource(place);
}}
        style={{
          padding: "10px",
transition: "0.2s",
          cursor: "pointer",
          borderBottom: "1px solid #ddd",
        }}
      >
        {place}
      </div>
    ))}
  </div>
)}
     <button
  onClick={swapLocations}
 style={{
  marginBottom: "12px",
  padding: "12px",
  width: "100%",
  background: "linear-gradient(135deg, #653f05, #d97706)",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "14px",
  transition: "0.3s",
  boxShadow: "0 4px 10px rgba(245,158,11,0.4)"
}}
>
  🔄 Swap Source & Destination
</button>
      <input
        placeholder="Enter Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        style={{
  display: "block",
  marginBottom: "12px",
  padding: "14px",
  width: "100%",
  border: "none",
  borderRadius: "10px",
  outline: "none",
  fontSize: "15px",
  background: "rgba(255,255,255,0.9)",
  transition: "0.3s",
  boxSizing: "border-box"
}}
      />
      {destination &&filteredSourceSuggestions.length > 0 && (
  <div
  style={{
    background: "white",
    width: "100%",
    borderRadius: "6px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    maxHeight: "150px",
    overflowY: "auto",
    marginBottom: "10px"
  }}
>
    {filteredDestinationSuggestions.map((place, index) => (
      <div
        key={index}
        onClick={() => {
  setDestination(place);
}}
        style={{
          padding: "10px",
transition: "0.2s",
          cursor: "pointer",
          borderBottom: "1px solid #ddd",
        }}
      >
        {place}
      </div>
    ))}
  </div>
)}

      <button
        onClick={searchRoute}
       style={{
  padding: "14px",
  width: "100%",
  background: "linear-gradient(135deg, #350319, #5e2547)",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "15px",
  transition: "0.3s",
  boxShadow: "0 4px 10px rgba(37,99,235,0.4)"
}}
      >
        {loading ? "Searching..." : "Search Route"}
      </button>
    </div>
    <div style={{ marginTop: "30px", width: "100%", maxWidth: "400px" }}>
  <MapContainer
  center={[17.6868, 83.2185]}
  zoom={12}
  style={{
  height: "320px",
  width: "100%",
  borderRadius: "18px",
  overflow: "hidden",
  boxShadow: "0 8px 20px rgba(0,0,0,0.25)"
}}
>
  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

  <FitBounds path={path} />
  
   <Polyline
  positions={path}
  pathOptions={{
    color: "#2563eb",
    weight: 6,
    opacity: 0.85,
    lineCap: "round",
    lineJoin: "round",
    dashArray: "8, 10"
  }}
/>
  {source && placeCoords[source] && (
  <Marker position={placeCoords[source]}>
    <Popup>Source: {source}</Popup>
  </Marker>
)}

{destination && placeCoords[destination] && (
  <Marker position={placeCoords[destination]}>
    <Popup>Destination: {destination}</Popup>
  </Marker>
)}
</MapContainer>
</div>
{loading && (
  <div style={{ marginTop: "20px", color: "#2563eb", fontWeight: "bold" }}>
    🔍 Searching best routes...
  </div>
)}
    {/* Results */}
    <div style={{ marginTop: "30px" }}>
      {Array.isArray(result) && result.length > 0 ? (
        result.map((r, index) => (
          <div
  key={index}
  onClick={() =>
  setPath([
    placeCoords[source],
    ...r.path.map((place) => placeCoords[place])
  ])
}
  style={{
  background: "rgba(255,255,255,0.18)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  padding: "18px",
  margin: "14px 0",
  borderRadius: "18px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  width: "100%",
  maxWidth: "420px",
  cursor: "pointer",
  transition: "0.3s",
  color: "white",
  border: "1px solid rgba(255,255,255,0.2)"
}}
onMouseOver={(e) => {
  e.currentTarget.style.transform = "translateY(-5px) scale(1.02)";
}}
onMouseOut={(e) => {
  e.currentTarget.style.transform = "translateY(0px) scale(1)";
}}
>
          <h3
  style={{
    color: "#bfdbfe",
    marginBottom: "10px",
    fontSize: "22px"
  }}
>
  🚌 Bus : 🚌 Bus {Array.isArray(r.buses) ? r.buses.join(" → ") : r.bus}
</h3>

<p>
  <b>Destination:</b> {destination}
</p>

<p>
  <b>Stops:</b>{" "}
  {Array.isArray(r.path)
    ? r.path.slice(0, -1).join(" → ")
    : "Direct Route"}
</p>
<p>
  <b>Estimated Time:</b> {r.totalTime} mins
  
</p>
 <p>
  📍 Route:
  {Array.isArray(r.path)
    ? ` ${source} → ${r.path.join(" → ")}`
    : " Route available"}
</p>

          </div>
        ))
      ) : result === "" ? null : (
  <div
  style={{
    marginTop: "20px",
    textAlign: "center",
    color: "#0f172a",
    background: "rgba(214, 126, 126, 0.85)",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)"
  }}
>
    <h3>😕 No routes found</h3>
    <p>Try different source or destination</p>
  </div>
)}
      
    </div>
    <footer
  style={{
    marginTop: "40px",
    color: "white",
    fontSize: "14px",
    opacity: 0.8,
    textAlign: "center"
  }}
>
  
</footer>
  </div>
);
};
export default App;