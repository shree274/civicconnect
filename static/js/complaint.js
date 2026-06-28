document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("complaintForm");

    if (!form) return;

    // Get Current Location
    document.getElementById("getLocation").onclick = () => {

        if (navigator.geolocation) {

            navigator.geolocation.getCurrentPosition(

                (position) => {

                    document.getElementById("location").value =
                        position.coords.latitude + ", " +
                        position.coords.longitude;

                },

                () => {

                    alert("Unable to get your location.");

                }

            );

        } else {

            alert("Geolocation is not supported by this browser.");

        }

    };

    // Submit Complaint
    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        const user = firebase.auth().currentUser;

        if (!user) {

            alert("Please login first.");

            window.location.href = "/login";

            return;

        }

        const complaint = {

            title: document.getElementById("title").value,

            description: document.getElementById("description").value,

            department: document.getElementById("department").value,

            location: document.getElementById("location").value,

            status: "Pending",

            priority: "Normal",

            assignedTo: "",

            userId: user.uid,

            userName: user.displayName,

            userEmail: user.email,

            createdAt: firebase.firestore.FieldValue.serverTimestamp()

        };

        try {

            const doc = await db.collection("complaints").add(complaint);

            alert("Complaint Submitted Successfully!\nComplaint ID: " + doc.id);

            form.reset();

            window.location.href = "/dashboard";

        }

        catch (err) {

            console.error(err);

            alert(err.message);

        }

    });

});