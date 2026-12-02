/* =========================
   RASNOVEL HAVEN
   NOVEL DATABASE
========================= */

const novels = [

    {
        id: "shadow",
        title: "Shadow Slave",
        author: "Guiltythree",
        genre: "Fantasy",
        tags: "Dark Fantasy, Action, Adventure",
        status: "Ongoing",
        cover: "cover-1",
        symbol: "☽",
        popularity: 100,
        description: "Growing up in poverty, Sunny never expected anything good from life. But after being chosen by the Nightmare Spell, he is transported into a dangerous world filled with monsters, supernatural powers, and deadly trials."
    },

    {
        id: "reverend",
        title: "Reverend Insanity",
        author: "Gu Zhen Ren",
        genre: "Cultivation",
        tags: "Xianxia, Psychological, Dark Fantasy",
        status: "Hiatus",
        cover: "cover-2",
        symbol: "☯",
        popularity: 99,
        description: "After five hundred years of life, Fang Yuan uses a mysterious Gu to travel back in time. With his experience and ruthless determination, he pursues immortality in a world governed by Gu Masters."
    },

    {
        id: "mysteries",
        title: "Lord of the Mysteries",
        author: "Cuttlefish That Loves Diving",
        genre: "Mystery",
        tags: "Fantasy, Supernatural, Adventure",
        status: "Completed",
        cover: "cover-3",
        symbol: "♜",
        popularity: 98,
        description: "Klein Moretti awakens in a mysterious world inspired by the Victorian era. As he discovers secret organizations, dangerous rituals, and supernatural pathways, he slowly uncovers the secrets of this strange world."
    },

    {
        id: "circle",
        title: "Lord of Mysteries 2: Circle of Inevitability",
        author: "Cuttlefish That Loves Diving",
        genre: "Mystery",
        tags: "Fantasy, Supernatural, Adventure",
        status: "Ongoing",
        cover: "cover-4",
        symbol: "◉",
        popularity: 90,
        description: "A new journey unfolds in the world of the Mysteries. Lumian Lee becomes entangled in strange events, hidden forces, and mysteries that stretch beyond ordinary understanding."
    },

    {
        id: "orv",
        title: "Omniscient Reader's Viewpoint",
        author: "Sing Shong",
        genre: "Action",
        tags: "Fantasy, Apocalypse, Adventure",
        status: "Completed",
        cover: "cover-5",
        symbol: "📖",
        popularity: 97,
        description: "Kim Dokja is the only reader who knows how the world will end. When his favorite web novel becomes reality, he must use his knowledge of the story to survive an unfamiliar and dangerous world."
    },

    {
        id: "tbate",
        title: "The Beginning After The End",
        author: "TurtleMe",
        genre: "Fantasy",
        tags: "Action, Adventure, Reincarnation",
        status: "Ongoing",
        cover: "cover-6",
        symbol: "⚔",
        popularity: 94,
        description: "King Grey is reincarnated into a world of magic and monsters. Given another chance at life, he must navigate a new world while confronting the consequences of his previous existence."
    },

    {
        id: "mother",
        title: "Mother of Learning",
        author: "Domagoj Kurmaic",
        genre: "Fantasy",
        tags: "Time Loop, Magic, Progression",
        status: "Completed",
        cover: "cover-7",
        symbol: "⌛",
        popularity: 88,
        description: "Zorian is a young mage who finds himself trapped in a time loop. Forced to repeat the same month, he gradually uncovers a much larger conspiracy while improving his magical abilities."
    },

    {
        id: "warlock",
        title: "Warlock of the Magus World",
        author: "The Plagiarist",
        genre: "Fantasy",
        tags: "Dark Fantasy, Magic, Adventure",
        status: "Completed",
        cover: "cover-8",
        symbol: "✧",
        popularity: 87,
        description: "Leylin travels to a world dominated by powerful mages. Equipped with an advanced artificial intelligence chip, he uses knowledge, calculations, and ambition to pursue greater power."
    },

    {
        id: "regressor",
        title: "A Regressor's Tale of Cultivation",
        author: "TurtleMe",
        genre: "Cultivation",
        tags: "Xianxia, Regression, Adventure",
        status: "Completed",
        cover: "cover-9",
        symbol: "☯",
        popularity: 91,
        description: "An ordinary man repeatedly returns to the beginning of his journey. Through countless attempts, he struggles to understand cultivation, improve himself, and discover the meaning of his existence."
    },

    {
        id: "horror",
        title: "My House of Horrors",
        author: "I Fix Air-Conditioners",
        genre: "Horror",
        tags: "Mystery, Supernatural, Thriller",
        status: "Completed",
        cover: "cover-10",
        symbol: "♧",
        popularity: 89,
        description: "A young man inherits a haunted house and discovers an unusual way to expand his business. As he explores increasingly terrifying locations, he encounters supernatural mysteries and dangerous entities."
    },

    {
        id: "kill",
        title: "Kill the Sun",
        author: "Wandering Agent",
        genre: "Action",
        tags: "Science Fiction, Fantasy, Adventure",
        status: "Ongoing",
        cover: "cover-11",
        symbol: "☀",
        popularity: 86,
        description: "In a world filled with mysterious powers and dangerous creatures, a young protagonist struggles to survive and uncover the truth behind the strange forces shaping humanity."
    },

    {
        id: "authors",
        title: "The Author's POV",
        author: "Entrail_JI",
        genre: "Fantasy",
        tags: "Action, Magic, Academy",
        status: "Completed",
        cover: "cover-12",
        symbol: "✒",
        popularity: 85,
        description: "A writer wakes up inside the world of his own unfinished novel. Knowing the original storyline, he attempts to survive while navigating the characters and events he once created."
    }

];


/* =========================
   VARIABLES
========================= */

let activeGenre = "All";

let saved = JSON.parse(
    localStorage.getItem("rasnovelSaved") || "[]"
);

const grid = document.getElementById("novelGrid");

const searchInput =
    document.getElementById("searchInput");

const sortSelect =
    document.getElementById("sortSelect");

const resultCount =
    document.getElementById("resultCount");

const emptyState =
    document.getElementById("emptyState");


/* =========================
   DISPLAY NOVELS
========================= */

function renderNovels() {

    const search =
        searchInput.value.toLowerCase().trim();

    let filtered = novels.filter(novel => {

        const matchesGenre =
            activeGenre === "All" ||
            novel.genre === activeGenre ||
            novel.tags.toLowerCase().includes(activeGenre.toLowerCase());

        const matchesSearch =
            `${novel.title} ${novel.author} ${novel.genre} ${novel.tags}`
            .toLowerCase()
            .includes(search);

        return matchesGenre && matchesSearch;

    });


    // SORTING

    if (sortSelect.value === "az") {

        filtered.sort((a, b) =>
            a.title.localeCompare(b.title)
        );

    } else {

        filtered.sort((a, b) =>
            b.popularity - a.popularity
        );

    }


    // RESULT COUNT

    resultCount.textContent =
        `${filtered.length} novels`;


    // EMPTY STATE

    emptyState.classList.toggle(
        "d-none",
        filtered.length !== 0
    );


    // GENERATE NOVEL CARDS

    grid.innerHTML = filtered.map(novel => `

        <div class="col-6 col-md-4 col-lg-3">

            <article class="novel-card">

                <div class="novel-cover">

                    <div class="cover-art ${novel.cover}">

                        <span class="cover-top">
                            RASNOVEL HAVEN
                        </span>

                        <span class="cover-symbol">
                            ${novel.symbol}
                        </span>

                        <span class="cover-title">
                            ${novel.title}
                        </span>

                    </div>

                    <button
                        class="bookmark-button ${saved.includes(novel.id) ? "saved" : ""}"
                        data-save="${novel.id}"
                        aria-label="Bookmark ${novel.title}">

                        ${saved.includes(novel.id) ? "♥" : "♡"}

                    </button>

                </div>


                <div class="novel-info">

                    <span class="novel-genre">
                        ${novel.genre}
                    </span>

                    <h3>${novel.title}</h3>

                    <p class="novel-author">
                        By ${novel.author}
                    </p>

                    <span class="novel-status">
                        ${novel.status}
                    </span>

                    <p class="novel-description">
                        ${novel.description.substring(0, 90)}...
                    </p>

                    <button
                        class="novel-details-button"
                        data-id="${novel.id}">

                        View Details ↗

                    </button>

                </div>

            </article>

        </div>

    `).join("");

}


/* =========================
   BOOKMARK SYSTEM
========================= */

function toggleSaved(id) {

    if (saved.includes(id)) {

        saved = saved.filter(item => item !== id);

    } else {

        saved.push(id);

    }

    localStorage.setItem(
        "rasnovelSaved",
        JSON.stringify(saved)
    );

    renderNovels();

}


/* =========================
   CARD CLICK EVENTS
========================= */

grid.addEventListener("click", function(event) {

    const bookmark =
        event.target.closest("[data-save]");

    if (bookmark) {

        toggleSaved(bookmark.dataset.save);
        return;

    }

    const details =
        event.target.closest("[data-id]");

    if (details) {

        openNovel(details.dataset.id);

    }

});


/* =========================
   NOVEL DETAILS MODAL
========================= */

function openNovel(id) {

    const novel = novels.find(
        item => item.id === id
    );

    if (!novel) return;


    document.getElementById("modalTitle").textContent =
        novel.title;

    document.getElementById("modalGenre").textContent =
        novel.genre.toUpperCase();

    document.getElementById("modalAuthor").textContent =
        "Written by " + novel.author;

    document.getElementById("modalDescription").textContent =
        novel.description;


    const modalCover =
        document.getElementById("modalCover");

    modalCover.className =
        `modal-cover cover-art ${novel.cover}`;

    modalCover.textContent =
        novel.symbol;


    // BOOKMARK INSIDE MODAL

    const bookmarkModal =
        document.getElementById("bookmarkModal");

    bookmarkModal.textContent =
        saved.includes(id)
        ? "♥ Saved to Reading List"
        : "+ Add to Reading List";


    bookmarkModal.onclick = function() {

        toggleSaved(id);

        bookmarkModal.textContent =
            saved.includes(id)
            ? "♥ Saved to Reading List"
            : "+ Add to Reading List";

    };


    // SHOW MODAL

    const modal = bootstrap.Modal.getOrCreateInstance(
        document.getElementById("novelModal")
    );

    modal.show();

}


/* =========================
   SEARCH
========================= */

searchInput.addEventListener("input", function() {

    renderNovels();

});


/* =========================
   SORTING
========================= */

sortSelect.addEventListener("change", function() {

    renderNovels();

});


/* =========================
   GENRE FILTER
========================= */

document.querySelectorAll(".genre-button")
    .forEach(button => {

        button.addEventListener("click", function() {

            activeGenre = this.dataset.genre;

            document.querySelectorAll(".genre-button")
                .forEach(item => {

                    item.classList.toggle(
                        "active",
                        item === this
                    );

                });

            renderNovels();

        });

    });


/* =========================
   RESET FILTERS
========================= */

document.getElementById("resetFilters")
    .addEventListener("click", function() {

        activeGenre = "All";

        searchInput.value = "";

        sortSelect.value = "popular";

        document.querySelectorAll(".genre-button")
            .forEach(button => {

                button.classList.toggle(
                    "active",
                    button.dataset.genre === "All"
                );

            });

        renderNovels();

    });


/* =========================
   FEATURED NOVELS
========================= */

document.querySelectorAll(".details-button")
    .forEach(button => {

        button.addEventListener("click", function() {

            openNovel(this.dataset.id);

        });

    });


/* =========================
   DARK / LIGHT MODE
========================= */

const themeToggle =
    document.getElementById("themeToggle");

if (localStorage.getItem("rasnovelTheme") === "light") {

    document.body.classList.add("light-mode");

}

themeToggle.textContent =
    document.body.classList.contains("light-mode")
    ? "☀"
    : "☾";


themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    const light =
        document.body.classList.contains("light-mode");

    localStorage.setItem(
        "rasnovelTheme",
        light ? "light" : "dark"
    );

    themeToggle.textContent =
        light ? "☀" : "☾";

});


/* =========================
   INITIALIZE WEBSITE
========================= */

renderNovels();

// ======================================
// COMMUNITY NOVEL SUGGESTIONS AND VOTING
// ======================================

const suggestionForm = document.getElementById("suggestionForm");
const suggestionList = document.getElementById("suggestionList");
const emptySuggestions = document.getElementById("emptySuggestions");

let communitySuggestions = JSON.parse(
    localStorage.getItem("rasNovelSuggestions") || "[]"
);

let userVote = localStorage.getItem("rasNovelUserVote");

function saveSuggestions() {
    localStorage.setItem(
        "rasNovelSuggestions",
        JSON.stringify(communitySuggestions)
    );
}

function displaySuggestions() {
    suggestionList.replaceChildren();

    emptySuggestions.style.display =
        communitySuggestions.length === 0 ? "block" : "none";

    // Display suggestions with the most votes first
    const sortedSuggestions = [...communitySuggestions].sort(
        (a, b) => b.votes - a.votes
    );

    sortedSuggestions.forEach((suggestion) => {
        const item = document.createElement("div");
        item.className = "suggestion-item";

        const title = document.createElement("h4");
        title.textContent = suggestion.title;

        const meta = document.createElement("p");
        meta.className = "suggestion-meta";
        meta.textContent = `${suggestion.author} • ${suggestion.genre}`;

        const reason = document.createElement("p");
        reason.className = "suggestion-reason";
        reason.textContent = suggestion.reason;

        const actions = document.createElement("div");
        actions.className = "suggestion-actions";

        const count = document.createElement("span");
        count.className = "vote-count";
        count.textContent = `${suggestion.votes} vote(s)`;

        const voteButton = document.createElement("button");
        voteButton.className = "vote-button";

        const alreadyVoted = userVote === suggestion.id;

        voteButton.textContent = alreadyVoted ? "Voted ✓" : "Vote for this";
        voteButton.classList.toggle("voted", alreadyVoted);

        voteButton.addEventListener("click", () => {
            // One active vote per browser
            if (userVote === suggestion.id) {
                alert("You have already voted for this novel.");
                return;
            }

            // Remove the previous vote if the user changes their choice
            if (userVote !== null) {
                const previousSuggestion = communitySuggestions.find(
                    s => s.id === userVote
                );

                if (previousSuggestion && previousSuggestion.votes > 0) {
                    previousSuggestion.votes--;
                }
            }

            suggestion.votes++;
            userVote = suggestion.id;

            localStorage.setItem("rasNovelUserVote", userVote);
            saveSuggestions();
            displaySuggestions();
        });

        actions.append(count, voteButton);
        item.append(title, meta, reason, actions);
        suggestionList.appendChild(item);
    });
}

// Submit a new novel suggestion
suggestionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = document.getElementById("suggestTitle").value.trim();
    const author = document.getElementById("suggestAuthor").value.trim();
    const genre = document.getElementById("suggestGenre").value;
    const reason = document.getElementById("suggestReason").value.trim();

    if (!title || !author || !genre || !reason) {
        alert("Please complete all fields.");
        return;
    }

    // Prevent duplicate suggestions by title
    const duplicate = communitySuggestions.some(
        s => s.title.toLowerCase() === title.toLowerCase()
    );

    if (duplicate) {
        alert("This novel has already been suggested!");
        return;
    }

    const newSuggestion = {
        id: Date.now().toString(),
        title: title,
        author: author,
        genre: genre,
        reason: reason,
        votes: 0
    };

    communitySuggestions.push(newSuggestion);

    saveSuggestions();
    displaySuggestions();

    suggestionForm.reset();

    alert("Your novel suggestion has been added!");
});

// Load saved suggestions when the page opens
displaySuggestions();

