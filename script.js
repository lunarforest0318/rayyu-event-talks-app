document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('searchInput');
    let allTalks = [];

    // Function to fetch and display talks
    async function fetchAndDisplayTalks() {
        try {
            const response = await fetch('data.json');
            allTalks = await response.json();
            displayTalks(allTalks);
        } catch (error) {
            console.error('Error fetching talks:', error);
            scheduleContainer.innerHTML = '<p>Error loading schedule. Please try again later.</p>';
        }
    }

    // Function to render talks
    function displayTalks(talksToDisplay) {
        scheduleContainer.innerHTML = ''; // Clear previous content

        talksToDisplay.forEach(talk => {
            if (talk.id === 'lunch') {
                const breakElement = document.createElement('div');
                breakElement.classList.add('break');
                breakElement.innerHTML = `
                    <h2>${talk.title}</h2>
                    <p>${talk.description}</p>
                    <p>Time: ${talk.startTime}</p>
                `;
                scheduleContainer.appendChild(breakElement);
            } else {
                const talkElement = document.createElement('div');
                talkElement.classList.add('talk');
                talkElement.innerHTML = `
                    <h2>${talk.title}</h2>
                    <p class="talk-meta">
                        <span><strong>Time:</strong> ${talk.startTime}</span>
                        <span><strong>Speakers:</strong> ${talk.speakers.join(', ')}</span>
                        <span><strong>Duration:</strong> ${talk.duration} min</span>
                    </p>
                    <p class="talk-description">${talk.description}</p>
                    <p class="talk-categories">
                        ${talk.categories.map(cat => `<span>${cat}</span>`).join('')}
                    </p>
                `;
                scheduleContainer.appendChild(talkElement);
            }
        });
    }

    // Search functionality
    searchInput.addEventListener('keyup', (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filteredTalks = allTalks.filter(talk =>
            talk.categories.some(cat => cat.toLowerCase().includes(searchTerm)) ||
            talk.title.toLowerCase().includes(searchTerm) ||
            talk.speakers.some(speaker => speaker.toLowerCase().includes(searchTerm))
        );
        displayTalks(filteredTalks);
    });

    // Initial load
    fetchAndDisplayTalks();
});
