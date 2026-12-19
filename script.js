document.addEventListener('DOMContentLoaded', () => {
    const scopeSelect = document.getElementById('scope-select');
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');

    // The URLs websites use to search
    const searchEngines = {
        google: 'https://www.google.com/search?q=',
        amazon: 'https://www.amazon.com/s?k=',
        youtube: 'https://www.youtube.com/results?search_query=',
        wikipedia: 'https://en.wikipedia.org/w/index.php?search=',
        reddit: 'https://www.reddit.com/search/?q=',
        ebay: 'https://www.ebay.com/sch/i.html?_nkw='
    };

    // Logic
    searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            search();
        }
    });

    searchButton.addEventListener('click', (event) => {
        event.preventDefault();
        search();
    });

    function search() {
        const query = searchInput.value.trim();

        if (!query) {
            searchInput.focus();
            return;
        }

        const selectedScope = scopeSelect.value;
        const baseUrl = searchEngines[selectedScope];

        if (baseUrl) {
            const destination = baseUrl + encodeURIComponent(query);
            window.location.href = destination;
        }
    }
})