import Select from "react-select";

function Filters({ barrios, selected, setSelected }) {
  const options = [
    { value: "Estaca", label: "Estaca" },
    ...barrios.map((b) => ({ value: b, label: b })),
  ];

  const selectedOption = options.find((opt) => opt.value === selected);

  return (
    <div style={{ marginBottom: "20px" }}>
      <Select
        options={options}
        value={selectedOption}
        onChange={(option) => setSelected(option.value)}
        placeholder="Selecciona un barrio..."
        isSearchable
      />
    </div>
  );
}

export default Filters;
