const quotesContainer =
  document.getElementById("quotesContainer");

const API_URL =
  "https://api.freeapi.app/api/v1/public/quotes";

async function fetchQuotes() {

  try {

    const response = await fetch(API_URL);

    const result = await response.json();

    const quotes = result.data.data;

    quotesContainer.innerHTML = "";

    quotes.forEach((quoteItem) => {

      const quote =
        quoteItem.content;

      const author =
        quoteItem.author;

      const card = document.createElement("div");

      card.className =
        "bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 flex flex-col justify-between";

      card.innerHTML = `

        <div>

          <p class="text-gray-700 text-lg leading-8 italic">
            "${quote}"
          </p>

        </div>

        <div class="mt-6">

          <p class="text-right font-bold text-black">
            — ${author}
          </p>

        </div>
      `;

      quotesContainer.appendChild(card);
    });

  } catch (error) {

    quotesContainer.innerHTML = `
      <p class="text-red-500 text-2xl">
        Failed to load quotes
      </p>
    `;

    console.log(error);
  }
}

fetchQuotes();