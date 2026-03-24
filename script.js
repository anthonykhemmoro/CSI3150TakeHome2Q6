//quotes i chose from the link i put in resources
const quotes = [
    "The greatest glory in life is not never falling, but rising every time we fall. - Nelson Mandela",
    "To get started, stop talking and start doing. - Walt Disney",
    "Your time is limited, so don’t spend it living someone else’s life. - Steve Jobs",
    "Life wouldn’t be exciting if everything was predictable. - Eleanor Roosevelt",
    "If you appreciate what you have, you’ll always feel like you have more. - Oprah Winfrey",
    "Set your goals high, even if you fail, you’ll still be ahead. - James Cameron",
    "Life happens while you’re busy making other plans. - John Lennon",
    "Spread kindness everywhere you go, and leave people happier than you found them. - Mother Teresa",
    "When things get tough, hold on and keep pushing forward. - Franklin D. Roosevelt",
    "Always remember that you are unique, just like everyone else. - Margaret Mead",
    "Don’t measure your days by results, but by the effort you put in. - Robert Louis Stevenson",
    "The future belongs to those who believe in their dreams. - Eleanor Roosevelt",
    "If you are taught, you remember, but if you are involved, you truly learn. - Benjamin Franklin",
    "In your darkest times, focus on finding the light. - Aristotle",
    "Happiness is something you can share with others. - Anne Frank"
];

const button = document.querySelector(".generate-btn");
const quoteText = document.querySelector(".quote");

//runs when the button is clicked
button.addEventListener("click", () => {

    //generate a random index based on the number of quotes
    const randomIndex = Math.floor(Math.random() * quotes.length);

    //update the quote on page
    quoteText.textContent = quotes[randomIndex];
});