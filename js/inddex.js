const quotes = [
  "Live as if you were to die tomorrow. Learn as if you were to live forever. ― Mahatma Gandhi",
  "We accept the love we think we deserve. ― Stephen Chbosky, The Perks of Being a Wallflower",
  "Insanity is doing the same thing, over and over again, but expecting different results. ― Narcotics Anonymous",
  "It is better to be hated for what you are than to be loved for what you are not. ― Andre Gide, Autumn Leaves",
  "A friend is someone who knows all about you and still loves you. ― Elbert Hubbard",
  "Always forgive your enemies; nothing annoys them so much. ― Oscar Wilde",
  "Be the change that you wish to see in the world. ― Mahatma Gandhi"
];

const quoteText = document.getElementById("quote");
const newQuoteBtn = document.getElementById("new-quote");

let remainingQuotes = [...quotes];

function newQuote() {

      if (remainingQuotes.length === 0) {
    remainingQuotes = [...quotes];
  }
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
  remainingQuotes.splice(randomIndex, 1);
}
