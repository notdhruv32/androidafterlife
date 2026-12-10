// Change these two URLs whenever you want.
const REDDIT_URL = "https://www.reddit.com/r/androidafterlife/";
const DISCORD_URL = "https://discord.gg/D63kCEPdBa";
const CONTACT_URL = "https://mail.google.com/mail/?view=cm&fs=1&to=devoloporsingh@gmail.com";

document.getElementById("reddit-link").href = REDDIT_URL;
document.getElementById("discord-link").href = DISCORD_URL;
document.getElementById("contact-link").href = CONTACT_URL;

const nostalgiaAudio = document.getElementById("nostalgia-audio");
document.getElementById("nostalgia-button").addEventListener("click", () => {
	nostalgiaAudio.currentTime = 0;
	nostalgiaAudio.play().catch((error) => console.error("Could not play the nostalgia sound.", error));
});
