import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PinVerify() {
  const [pin, setPin] = useState("");
  const navigate = useNavigate();
  const userId = localStorage.getItem("user_id");

  const handleVerify = async () => {
    const response = await fetch("http://127.0.0.1:5000/verify_pin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: userId,
        pin: pin,
      }),
    });

    const data = await response.json();

    if (data.status === "success") {
      navigate("/dashboard");  // 🔥 now go to dashboard
    } else if (data.status === "wrong") {
      alert("Wrong PIN. Remaining: " + data.remaining);
    } else if (data.status === "locked") {
      alert("Account Locked!");
    }
  };

  return (
    <div>
      <h2>Enter PIN</h2>
      <input
        type="password"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
      />
      <button onClick={handleVerify}>Verify</button>
    </div>
  );
}

export default PinVerify;
