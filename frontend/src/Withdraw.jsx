import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Withdraw() {
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const [step, setStep] = useState(1);
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState("");


  const navigate = useNavigate();
  const userId = localStorage.getItem("user_id");

  // Step 1 → Enter Amount
  const handleAmountSubmit = () => {
    if (amount === "" || parseFloat(amount) <= 0) {
      alert("Enter valid amount");
      return;
    }
    setStep(2);
  };

  // Step 2 → Verify PIN
  const verifyPin = () => {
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
        completeWithdraw();
      } else {
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);

        if (newAttempts >= 3) {
          setMessage("3 Incorrect PIN attempts. Redirecting to Login...");

          setTimeout(() => {
            localStorage.removeItem("user_id");
            navigate("/");
          }, 2000);
        } else {
          setMessage(`Incorrect PIN. Attempts left: ${3 - newAttempts}`);
        }
      }
    });
};



  // Step 3 → Withdraw Money
  const completeWithdraw = () => {
    fetch("http://127.0.0.1:5000/withdraw", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ user_id: userId, amount: amount }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setMessage("Withdraw Successful");
          setStep(3);

          setTimeout(() => {
            navigate("/dashboard");
          }, 2000);
        } else if (data.status === "insufficient") {
          alert("Insufficient Balance");
        } else {
          alert("Withdraw Failed");
        }
      });
  };

  return (
    <div style={styles.container}>
      {step === 1 && (
        <>
          <h2>Enter Amount to Withdraw</h2>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleAmountSubmit} style={styles.button}>
            Next
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <h2>Enter PIN</h2>
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            style={styles.input}
          />
          <button onClick={verifyPin} style={styles.button}>
            Confirm
          </button>
          {message && <p style={{ color: "red" }}>{message}</p>}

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

export default Withdraw;
