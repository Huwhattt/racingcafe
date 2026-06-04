document.addEventListener('DOMContentLoaded', () => {

    const searchBar = document.getElementById('searchBar');

    const filterMenu = document.getElementById('filterMenu');

    const menuCards = document.querySelectorAll('.menu-card');

    function filterCards(){

        const searchValue =
            searchBar.value.toLowerCase();

        const filterValue =
            filterMenu.value;

        menuCards.forEach(card => {

            const title = card
                .querySelector('h2')
                .textContent
                .toLowerCase();

            /* SEARCH */

            const matchesSearch =
                title.includes(searchValue);

            /* FILTER */

            const matchesFilter =

                filterValue === 'all' ||

                card.classList.contains(filterValue);

            /* SHOW / HIDE */

            if(matchesSearch && matchesFilter){

                card.style.display = 'block';

            }

            else {

                card.style.display = 'none';

            }

        });

    }

    searchBar.addEventListener('keyup', filterCards);

    filterMenu.addEventListener('change', filterCards);

});