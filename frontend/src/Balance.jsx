import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Balance() {
  const [pin, setPin] = useState("");
  const [balance, setBalance] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const userId = localStorage.getItem("user_id");

  const handleCheckBalance = async () => {
    // Step 1: Verify PIN
    const verifyResponse = await fetch("http://127.0.0.1:5000/verify_pin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId, pin: pin }),
    });

    const verifyData = await verifyResponse.json();

    if (verifyData.status === "success") {
      // Step 2: Fetch Balance
      const balanceResponse = await fetch("http://127.0.0.1:5000/check_balance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId }),
      });

      const balanceData = await balanceResponse.json();

      if (balanceData.status === "success") {
        setBalance(balanceData.balance);
        setError("");
      }
    } 
    else if (verifyData.status === "wrong") {
      setError("Wrong PIN. Remaining attempts: " + verifyData.remaining);
    } 
    else if (verifyData.status === "locked") {
      alert("Account Locked!");
      localStorage.removeItem("user_id");
      navigate("/");
    }
  };

  return (
    <div style={styles.container}>
      {balance === null ? (
        <>
          <h2>Enter PIN to Check Balance</h2>
          <input
            type="password"
            maxLength="4"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleCheckBalance} style={styles.button}>
            Check Balance
          </button>
          <p style={{ color: "red" }}>{error}</p>
        </>
      ) : (
        <>
          <h2>Your Available Balance</h2>
          <h1>₹ {balance}</h1>
          <button onClick={() => navigate("/dashboard")} style={styles.button}>
            Back to Dashboard
          </button>
        </>
      )}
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
    marginBottom: "10px",
    fontSize: "16px",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "blue",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default Balance;