import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Deposit() {
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const [step, setStep] = useState(1); // 1 = amount, 2 = pin, 3 = success
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const userId = localStorage.getItem("user_id");

  const handleAmountSubmit = () => {
    if (amount <= 0) {
      setMessage("Enter valid amount");
      return;
    }
    setMessage("");
    setStep(2); // move to PIN step
  };

  const handlePinSubmit = () => {
    fetch("http://127.0.0.1:5000/verify_pin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ user_id: userId, pin: pin }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          completeDeposit();
        } else if (data.status === "wrong") {
          setMessage("Wrong PIN. Remaining: " + data.remaining);
        } else if (data.status === "locked") {
          localStorage.removeItem("user_id");
          alert("Too many wrong attempts. Login again.");
          navigate("/");
        }
      });
  };

  const completeDeposit = () => {
  fetch("http://127.0.0.1:5000/deposit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ user_id: userId, amount: amount }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.status === "success") {
        setStep(3);
        setMessage("Transaction Successful");

        // Automatically go back after 2 seconds
        setTimeout(() => {
          navigate("/dashboard");
        }, 2000);
      } else {
        setMessage("Transaction Failed");
      }
    });
};


  return (
    <div style={styles.container}>
      {step === 1 && (
        <>
          <h2>Enter Amount to Deposit</h2>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleAmountSubmit} style={styles.button}>
            Next
          </button>
          <p style={{ color: "red" }}>{message}</p>
        </>
      )}

      {step === 2 && (
        <>
          <h2>Enter PIN</h2>
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            maxLength="4"
            style={styles.input}
          />
          <button onClick={handlePinSubmit} style={styles.button}>
            Confirm
          </button>
          <p style={{ color: "red" }}>{message}</p>
        </>
      )}

      {step === 3 && (
            <>
                <h2 style={{ color: "green" }}>{message}</h2>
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
    marginTop: "10px",
  },
};

export default Deposit;
