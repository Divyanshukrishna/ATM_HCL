import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const options = [
    { id: 1, text: "Check Balance", color: "blue" },
    { id: 2, text: "Change Pin", color: "blue" },
    { id: 3, text: "Withdraw", color: "blue" },
    { id: 4, text: "Exit", color: "red" },
    { id: 5, text: "Deposit", color: "blue" },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        {options.map((option) => (
          <div
            key={option.id}
            onClick={() => setSelected(option.id)}
            style={{
              ...styles.box,
              backgroundColor:
                selected === option.id ? "blue" : "white",
              border:
                selected === option.id
                  ? "3px solid blue"
                  : "2px solid gray",
            }}
          >
            <h3
              style={{
                color:
                  selected === option.id
                    ? "white"
                    : option.color,
                transition: "0.3s",
              }}
            >
              {option.text}
            </h3>
          </div>
        ))}
      </div>

      <button
        style={styles.nextButton}
        onClick={() => {
          if (selected === 1) navigate("/balance");
          if (selected === 2) navigate("/change-pin");
          if (selected === 3) navigate("/withdraw");
          if (selected === 4) {
            localStorage.removeItem("user_id");
            navigate("/");
          }
          if (selected === 5) navigate("/deposit");
        }}
      >
        Next
      </button>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "40px",
    backgroundColor: "#f4f6f9",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "30px",
    marginTop: "100px",
  },
  box: {
    height: "120px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    borderRadius: "10px",
    transition: "all 0.3s ease",
    fontWeight: "bold",
  },
  nextButton: {
    alignSelf: "flex-end",
    padding: "12px 25px",
    backgroundColor: "blue",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Dashboard;
