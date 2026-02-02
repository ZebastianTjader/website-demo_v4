// JavaScript som hanterar formuläret, validering samt visning av det nyskapade kontot

// Hämtar formuläret
let form = document.getElementById("registreringsform");

// Funktion som körs när formuläret skickas
form.onsubmit = function () {
    // Hämtar alla värden från formuläret
    let fornamn = document.getElementById("fornamn").value;
    let efternamn = document.getElementById("efternamn").value;
    let age = parseInt(document.getElementById("age").value);
    let kon = document.querySelector('input[name="kon"]:checked');
    let epost = document.getElementById("epost").value;
    let telefonnummer = document.getElementById("telefonnummer").value;
    let anvandarnamn = document.getElementById("anvandarnamn").value;
    let password = document.getElementById("losenord").value;
    let confirmPassword = document.getElementById("bekrafta_losenord").value;
    let program = document.getElementById("universitetsprogram").value;
    let villkor = document.getElementById("villkor").checked;

    // Validering av användarens inmatning innan kontot skapas

    // Kontrollerar att användarens ålder är inom tillåtet intervall, såväl unga vuxna som äldre vuxna
    if (age < 18 || age > 90) {
        alert("Du måste vara mellan 18 och 90 år för att skapa ett konto.");
        return false;
    }

    // Kontrollerar att lösenorden matchar varandra
    if (password != confirmPassword) {
        alert("Lösenorden matchar inte. Försök igen.");
        return false;
    }

    // Kontrollerar att ett kön är valt
    if (!kon) {
        alert("Välj ditt kön.");
        return false;
    }

    // Kontrollerar att användaren har accepterat användarvillkoren
    if (!villkor) {
        alert("Du måste acceptera villkoren.");
        return false;
    }

    // Om allt är korrekt visas användarens uppgifter i resultat-diven
    let resultatDiv = document.getElementById("resultat");
    resultatDiv.innerHTML = `
        <h2>Välkommen ${fornamn} till Universitet Framtid på programmet: ${program}!</h2>
        <p><strong>Namn:</strong> ${fornamn} ${efternamn}</p>
        <p><strong>Ålder:</strong> ${age}</p>
        <p><strong>Kön:</strong> ${kon.value}</p>
        <p><strong>E-post:</strong> ${epost}</p>
        <p><strong>Telefon:</strong> ${telefonnummer}</p>
        <p><strong>Användarnamn:</strong> ${anvandarnamn}</p>
        <p><strong>Universitetsprogram:</strong> ${program}</p>
    `;

    // Ändrar texten i webbläsarfliken när kontot är skapat
    document.title = "Universitet Framtid - Välkommen";

    // Gömmer formuläret efter att kontot har skapats
    document.querySelector(".skapakonto").style.display = "none";

    // Tar bort rubriken "Skapa ett konto:", i syfte att formulärtiteln inte visas efter kontot skapats
    let rubrik = document.getElementById("rubrik");
    rubrik.textContent = "";

    // Förhindrar att formuläret skickas och sidan laddas om
    return false;
};