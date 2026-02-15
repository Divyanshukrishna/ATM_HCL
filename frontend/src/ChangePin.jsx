import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ChangePin() {
  const [oldPin, setOldPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(0);

  const navigate = useNavigate();
  const userId = localStorage.getItem("user_id");

  const handleChangePin = () => {
    fetch("http://127.0.0.1:5000/change_pin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: userId,
        old_pin: oldPin,
        new_pin: newPin,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setMessage("PIN Changed Successfully");

          setTimeout(() => {
            navigate("/dashboard");
          }, 2000);
        } else if (data.status === "wrong_pin") {
          const newAttempts = attempts + 1;
          setAttempts(newAttempts);

          if (newAttempts >= 3) {
            setMessage("3 Incorrect Attempts. Redirecting to Login...");

            setTimeout(() => {
              localStorage.removeItem("user_id");
              navigate("/");
            }, 2000);
          } else {
            setMessage(
              `Incorrect Old PIN. Attempts left: ${3 - newAttempts}`
            );
          }
        } else {
          setMessage("Something went wrong");
        }
      });
  };

  return (
    <div style={styles.container}>
      <h2>Change PIN</h2>

      <input
        type="password"
        placeholder="Enter Old PIN"
        value={oldPin}
        onChange={(e) => setOldPin(e.target.value)}
        style={styles.input}
      />

      <input
        type="password"
        placeholder="Enter New PIN"
        value={newPin}
        onChange={(e) => setNewPin(e.target.value)}
        style={styles.input}
      />

      <button onClick={handleChangePin} style={styles.button}>
        Confirm
      </button>

      {message && <p style={{ color: "red" }}>{message}</p>}
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    padding: "10px",
    margin: "10px",
    width: "200px",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "blue",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default ChangePin;
