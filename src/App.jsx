import { useState, useMemo } from "react";
import { useSheetData } from "./hooks/useSheetData";
import Card from "./components/Card";
import Filters from "./components/Filters";
import "./index.css";

function App() {
  const data = useSheetData();
  const [selected, setSelected] = useState("Estaca");

  const barrios = useMemo(() => {
    return [
      ...new Set(data.map((d) => d.Barrio).filter((b) => b !== "Estaca")),
    ];
  }, [data]);

  const filtered = data.filter((item) => {
    if (selected === "ALL") return true;
    return item.Barrio === selected;
  });
  console.log("data recibida", data);
  return (
    <div className="container">
      <h1>Dashboard de Metas</h1>

      <Filters
        barrios={barrios}
        selected={selected}
        setSelected={setSelected}
      />

      <div className="grid">
        {filtered.map((item, i) => (
          <Card key={i} item={item} />
        ))}
      </div>
    </div>
  );
}

export default App;
