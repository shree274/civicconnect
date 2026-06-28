firebase.auth().onAuthStateChanged(async (user) => {

    if (!user) {

        window.location.href = "/login";

        return;

    }

    const doc = await db.collection("users")

        .doc(user.uid)

        .get();

    const data = doc.data();

    document.getElementById("photo").src = data.photo;

    document.getElementById("name").innerHTML = data.name;

    document.getElementById("email").innerHTML = data.email;

    document.getElementById("points").innerHTML = data.points;

    document.getElementById("reported").innerHTML = data.complaintsReported;

    document.getElementById("resolved").innerHTML = data.complaintsResolved;

    // Simple rank

    let rank = "Bronze";

    if (data.points >= 500)

        rank = "Silver";

    if (data.points >= 1000)

        rank = "Gold";

    if (data.points >= 2000)

        rank = "Diamond";

    document.getElementById("rank").innerHTML = rank;

    // Progress Bar

    let progress = Math.min((data.points / 2000) * 100, 100);

    document.getElementById("progressBar").style.width = progress + "%";

    // Badge

    let badge = "🥉 Beginner";

    if (data.points >= 500)

        badge = "🥈 Active Citizen";

    if (data.points >= 1000)

        badge = "🥇 Community Hero";

    if (data.points >= 2000)

        badge = "💎 Civic Champion";

    document.getElementById("badge").innerHTML = badge;

});