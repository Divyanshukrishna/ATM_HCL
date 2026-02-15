from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, User
from config import Config

app = Flask(__name__)
app.config.from_object(Config)

db.init_app(app)
CORS(app)

# Create tables
with app.app_context():
    db.create_all()

with app.app_context():
    if not User.query.first():
        user1 = User(user_id="1125", password="abc", balance=10000, pin="1125")
        user2 = User(user_id="1126", password="def", balance=10000, pin="1126")
        user3 = User(user_id="1127", password="ghi", balance=10000, pin="1127")

        db.session.add_all([user1, user2, user3])
        db.session.commit()



# ---------------- LOGIN ----------------
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    user_id = data.get("user_id")
    password = data.get("password")

    user = User.query.filter_by(user_id=user_id).first()

    if user and user.password == password:
        return jsonify({
            "status": "success",
            "pin_set": True if user.pin else False
        })

    return jsonify({"status": "fail"})


# ---------------- SET PIN ----------------
@app.route("/set_pin", methods=["POST"])
def set_pin():
    data = request.json
    user_id = data.get("user_id")
    new_pin = data.get("pin")

    user = User.query.filter_by(user_id=user_id).first()

    if not user:
        return jsonify({"status": "fail"})

    user.pin = new_pin
    db.session.commit()

    return jsonify({"status": "success"})


# ---------------- VERIFY PIN ----------------
@app.route("/verify_pin", methods=["POST"])
def verify_pin():
    data = request.json
    user_id = str(data.get("user_id"))
    entered_pin = str(data.get("pin"))

    user = User.query.filter_by(user_id=user_id).first()

    if not user:
        return jsonify({"status": "fail"})

    if str(user.pin) == entered_pin:
        user.attempts = 0
        db.session.commit()
        return jsonify({"status": "success"})

    else:
        user.attempts += 1

        if user.attempts >= 3:
            user.attempts = 0
            db.session.commit()
            return jsonify({"status": "locked"})

        db.session.commit()
        return jsonify({
            "status": "wrong",
            "remaining": 3 - user.attempts
        })

# ---------------- CHECK BALANCE ----------------
@app.route("/check_balance", methods=["POST"])
def check_balance():
    data = request.json
    user_id = str(data.get("user_id"))
    pin = str(data.get("pin"))

    user = User.query.filter_by(user_id=user_id).first()

    if not user:
        return jsonify({"status": "fail"})

    if str(user.pin) != pin:
        return jsonify({"status": "fail", "message": "Invalid PIN"}), 401

    return jsonify({
        "status": "success",
        "balance": user.balance
    })


# ---------------- WITHDRAW ----------------
@app.route("/withdraw", methods=["POST"])
def withdraw():
    data = request.json
    user_id = data.get("user_id")
    amount = float(data.get("amount"))

    user = User.query.filter_by(user_id=user_id).first()

    if not user:
        return jsonify({"status": "fail"})

    if amount <= 0:
        return jsonify({"status": "invalid"})

    if user.balance < amount:
        return jsonify({"status": "insufficient"})

    user.balance -= amount
    db.session.commit()

    return jsonify({
        "status": "success",
        "new_balance": user.balance
    })


# ---------------- DEPOSIT ----------------
@app.route("/deposit", methods=["POST"])
def deposit():
    data = request.json
    user_id = data.get("user_id")
    amount = float(data.get("amount"))

    user = User.query.filter_by(user_id=user_id).first()

    if not user:
        return jsonify({"status": "fail"})

    if amount <= 0:
        return jsonify({"status": "invalid"})

    user.balance += amount
    db.session.commit()

    return jsonify({
        "status": "success",
        "new_balance": user.balance
    })



# ---------------- CHANGE PIN ----------------
@app.route("/change_pin", methods=["POST"])
def change_pin():
    data = request.json
    user_id = data.get("user_id")
    old_pin = data.get("old_pin")
    new_pin = data.get("new_pin")

    user = User.query.filter_by(user_id=user_id).first()

    if not user:
        return jsonify({"status": "fail"})

    if user.pin != old_pin:
        return jsonify({"status": "wrong_pin"})

    user.pin = new_pin
    user.attempts = 0
    db.session.commit()

    return jsonify({"status": "success"})


if __name__ == "__main__":
    app.run(debug=True)
