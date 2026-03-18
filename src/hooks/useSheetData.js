import { useEffect, useState } from "react";
import Papa from "papaparse";

const URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTYkvThz997qdwZmhGfFDkfwvaFQbt5vEc6ZeDVY_4xtgmXFrGeUVX5WOle3LY_Cw/pub?output=csv";

export function useSheetData() {
  const [data, setData] = useState([]);

  useEffect(() => {
    Papa.parse(URL, {
      download: true,
      header: false, // 🔥 importante
      skipEmptyLines: true,
      complete: (results) => {
        const rows = results.data;

        let indicadores = [];
        let currentType = "Meta"; // Meta | T1 | T2 | T3 | T4

        const map = {}; // 🔥 acumulador

        for (let i = 0; i < rows.length; i++) {
          const row = rows[i];

          const col1 = row[1]; // Barrio / títulos

          if (!col1) continue;

          // 🔥 detectar bloques
          if (col1.includes("Logrado-Trimestre 1")) {
            currentType = "T1";
            continue;
          }
          if (col1.includes("Logrado-Trimestre 2")) {
            currentType = "T2";
            continue;
          }
          if (col1.includes("Logrado-Trimestre 3")) {
            currentType = "T3";
            continue;
          }
          if (col1.includes("Logrado-Trimestre 4")) {
            currentType = "T4";
            continue;
          }

          // 🔥 detectar encabezado
          if (col1 === "Barrio") {
            indicadores = row.slice(2); // columnas _2 → _13
            continue;
          }

          // 🔥 si es un barrio
          const barrio = col1;

          indicadores.forEach((indicador, idx) => {
            if (!indicador) return;

            const value = Number(row[idx + 2]) || 0;

            const key = `${barrio}-${indicador}`;

            if (!map[key]) {
              map[key] = {
                Barrio: barrio,
                Indicador: indicador,
                Meta: 0,
                T1: 0,
                T2: 0,
                T3: 0,
                T4: 0,
              };
            }

            map[key][currentType] = value;
          });
        }

        const clean = Object.values(map);

        console.log("CLEAN:", clean);
        setData(clean);
      },
    });
  }, []);

  return data;
}
