const reserveBtn = document.getElementById("reserveBtn");
const reservationForm = document.getElementById("reservationForm");
const closeBtn = document.getElementById("closeBtn");
const submitBtn = document.getElementById("submitBtn");
const name = document.getElementById("name");
const email = document.getElementById("email");
const people = document.getElementById("people");
const output = document.getElementById("output");
const successMessage = document.getElementById("successMessage");


reserveBtn.addEventListener("click", function(){

    reservationForm.style.display = "flex";

});


closeBtn.addEventListener("click", function(){

    reservationForm.style.display = "none";

});


submitBtn.addEventListener("click", function(){

    if(name.value === "" || email.value === "" || people.value === ""){

        output.innerHTML = "Please fill in all the fields.";
        output.style.color = "red";

    }
    else{

        successMessage.innerHTML =
        "✅ Reservation Successful! Thank you, " + name.value + "!";
 
        successMessage.style.display = "block";

        reservationForm.style.display = "none";

        setTimeout(function(){

            successMessage.style.display = "none";

        }, 3000);

        name.value = "";
        email.value = "";
        people.value = "";

    }

});

const joinBtn = document.getElementById("joinBtn");
const joinMessage = document.getElementById("joinMessage");

joinBtn.addEventListener("click", function(){

    joinMessage.innerHTML = "📚 You have successfully joined the Book Club!";

    joinMessage.style.display = "block";

    setTimeout(function(){

        joinMessage.style.display = "none";

    }, 3000);

});


function recommendBook(mood) {

    const moodResult = document.getElementById("moodResult");

    if (mood === "happy") {

        moodResult.innerHTML =
            "<h3>😊 Your Book Match</h3>" +
            "<p><b>Harry Potter</b></p>" +
            "<p>A magical and fun story for a happy mood.</p>";

    }

    else if (mood === "calm") {

        moodResult.innerHTML =
            "<h3>🌙 Your Book Match</h3>" +
            "<p><b>White Nights</b></p>" +
            "<p>A beautiful choice for a quiet evening.</p>";

    }

    else if (mood === "thoughtful") {

        moodResult.innerHTML =
            "<h3>🧠 Your Book Match</h3>" +
            "<p><b>Metamorphosis</b></p>" +
            "<p>A thought-provoking story.</p>";

    }

    else if (mood === "exciting") {

        moodResult.innerHTML =
            "<h3>🔥 Your Book Match</h3>" +
            "<p><b>Great Expectations</b></p>" +
            "<p>A fascinating story for an exciting mood.</p>";

    }

    // Show the result
    moodResult.style.display = "block";

    // Close after 3 seconds
    setTimeout(function () {
        moodResult.style.display = "none";
    }, 3000);

}

