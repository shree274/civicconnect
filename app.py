from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("home.html")

@app.route("/login")
def login():
    return render_template("login.html")

@app.route("/profile")
def profile():
    return render_template("citizen/profile.html")

@app.route("/dashboard")
def dashboard():
    return render_template("citizen/dashboard.html")

@app.route("/submit_complaint")
def submit_complaint():
    return render_template("citizen/submit_complaint.html")

@app.route("/worker/dashboard")
def worker_dashboard():
    return render_template("worker/dashboard.html")

@app.route("/my_complaints")
def my_complaints():
    return render_template("citizen/my_complaints.html")

@app.route("/admin/users")
def admin_users():
    return render_template("admin/users.html")

if __name__ == "__main__":
    app.run(debug=True)