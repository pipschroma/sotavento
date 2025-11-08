const userData = [
    {username: "Meri", password: "meri123"},
    {username: "Lyra", password: "lyra456"},
    {username: "Ace", password: "ace789"},
    {username: "Maeve", password: "maeve321"},
    {username: "Mikhail", password: "mike654"},
    {username: "Lucerne", password: "lucer111"},
    {username: "Emrys", password: "emrys999"}
];

function trylogin() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const user = userData.find(
        u => u.username === username && u.password === password
    );

    if (user) {
        localStorage.setItem("loggedUser", username);
        window.location.href = "main.html";
    } else {
        alert("Login failed. Please check your username and password.");
    }
}
