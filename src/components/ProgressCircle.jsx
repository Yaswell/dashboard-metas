function ProgressCircle({ percentage }) {
  const getColor = (p) => {
    if (p < 50) return "#ef4444"; // rojo
    if (p < 80) return "#f59e0b"; // amarillo
    return "#22c55e"; // verde
  };
  return (
    <div className="circle">
      <div
        className="circle-inner"
        style={{
          background: `conic-gradient(${getColor(percentage)} ${percentage}%, #1f2937 ${percentage}%)`,
        }}
      >
        <span>{Math.round(percentage)}%</span>
      </div>
    </div>
  );
}

export default ProgressCircle;
