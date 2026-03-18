import ProgressCircle from "./ProgressCircle";

type Item = {
  Barrio: string;
  Indicador: string;
  Meta: number;
  T1: number;
  T2: number;
  T3: number;
  T4: number;
};

function Card({ item }: { item: Item }) {
  const total = item.T1 + item.T2 + item.T3 + item.T4;

  const percentage =
    item.Meta > 0 ? Math.min((total / item.Meta) * 100, 100) : 0;

  // 📈 Tendencia
  const getTrend = () => {
    const values = [item.T1, item.T2, item.T3, item.T4];

    let lastIndex = values.length - 1;

    while (lastIndex > 0 && values[lastIndex] === 0) {
      lastIndex--;
    }

    const current = values[lastIndex];
    const prev = values[lastIndex - 1] || 0;

    if (current > prev) return { icon: "⬆️", color: "#22c55e" };
    if (current < prev) return { icon: "⬇️", color: "#ef4444" };
    return { icon: "➖", color: "#64748b" };
  };

  const trend = getTrend();

  // 🚦 Semáforo inteligente
  const getStatus = () => {
    const values = [item.T1, item.T2, item.T3, item.T4];

    let currentIndex = values.length - 1;

    while (currentIndex > 0 && values[currentIndex] === 0) {
      currentIndex--;
    }

    const progress = item.Meta > 0 ? (total / item.Meta) * 100 : 0;

    const expected = (currentIndex + 1) * 25;

    if (progress >= expected) {
      return { label: "En buen camino", color: "#22c55e" };
    }

    if (progress >= expected - 15) {
      return { label: "Riesgo", color: "#f59e0b" };
    }

    return { label: "Atrasado", color: "#ef4444" };
  };

  const status = getStatus();

  return (
    <div className="card" style={{ borderLeft: `4px solid ${status.color}60` }}>
      <h3>{item.Indicador}</h3>
      <p>{item.Barrio}</p>

      <ProgressCircle percentage={percentage} />

      {/* 📊 Meta */}
      <p className="meta">
        {total} / {item.Meta}
      </p>

      {/* 📈 Tendencia */}
      <p className="trend" style={{ color: trend.color, fontWeight: "bold" }}>
        {trend.icon} vs trimestre anterior
      </p>

      {/* 🚦 Semáforo */}
      <div
        style={{
          marginTop: "8px",
          padding: "6px",
          borderRadius: "8px",

          color: "white",
          fontSize: "12px",
          fontWeight: "bold",
        }}
      >
        <div
          className="status"
          style={{
            background: `${status.color}10`,
            color: status.color,
          }}
        >
          {status.label}
        </div>

        {/* 📅 Resultados por trimestre */}
        <div className="trimestres">
          <div className={`trimestre ${item.T1 > 0 ? "active" : ""}`}>
            <strong>T1</strong>
            <span>{item.T1}</span>
          </div>

          <div className={`trimestre ${item.T2 > 0 ? "active" : ""}`}>
            <strong>T2</strong>
            <span>{item.T2}</span>
          </div>

          <div className={`trimestre ${item.T3 > 0 ? "active" : ""}`}>
            <strong>T3</strong>
            <span>{item.T3}</span>
          </div>

          <div className={`trimestre ${item.T4 > 0 ? "active" : ""}`}>
            <strong>T4</strong>
            <span>{item.T4}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
