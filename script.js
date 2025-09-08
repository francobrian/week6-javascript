// Theme toggle functionality
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');
const themeText = themeToggleBtn.querySelector('span');

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        themeText.textContent = 'Light Mode';
        themeIcon.textContent = '☀️';
    } else {
        themeText.textContent = 'Dark Mode';
        themeIcon.textContent = '🌙';
    }
});

// Destination information (in a real application, this would come from a database)
const destinations = {
    'maasai-mara': {
        title: 'Maasai Mara National Reserve',
        content: `<p>Maasai Mara is one of Africa's most famous safari destinations, known for its exceptional population of lions, leopards, cheetahs, and the annual Great Migration of wildebeest and zebra.</p>
        <p>The reserve is located in southwestern Kenya and covers an area of 1,510 square km. It's named after the Maasai people, the ancestral inhabitants of the area, and their description of the area when looked at from afar: "Mara" means "spotted" in the local Maasai language.</p>
        <p><strong>Best Time to Visit:</strong> July to October for the Great Migration, though wildlife viewing is good year-round.</p>
        <p><strong>Key Activities:</strong> Game drives, hot air balloon safaris, visiting Maasai villages, photography, and bird watching.</p>
        <p><strong>Travel Tips:</strong> Book accommodations well in advance, especially during migration season. Bring binoculars, a good camera, and neutral-colored clothing for game drives.</p>`
    },
    'amboseli': {
        title: 'Amboseli National Park',
        content: `<p>Amboseli National Park is famous for its large elephant herds and views of Mount Kilimanjaro, Africa's highest peak. The park covers 392 square km and is located in southern Kenya.</p>
        <p><strong>Best Time to Visit:</strong> June to October and January to February for the best wildlife viewing and clear views of Kilimanjaro.</p>
        <p><strong>Key Activities:</strong> Game drives, photography, bird watching, and visiting Maasai communities.</p>
        <p><strong>Travel Tips:</strong> Early morning and late afternoon are the best times for photography when Kilimanjaro is most visible. The park can get dusty, so protect your camera equipment.</p>`
    },
    'diani': {
        title: 'Diani Beach',
        content: `<p>Diani Beach is one of Africa's leading beach destinations, known for its pristine white sand, clear blue waters, and coral reefs. It's located on the Indian Ocean coast south of Mombasa.</p>
        <p><strong>Best Time to Visit:</strong> January to February and June to October for the driest weather and best diving conditions.</p>
        <p><strong>Key Activities:</strong> Swimming, sunbathing, snorkeling, scuba diving, kitesurfing, and visiting the nearby Colobus Monkey Conservation Centre.</p>
        <p><strong>Travel Tips:</strong> Don't forget sunscreen and mosquito repellent. Try the fresh seafood at beachfront restaurants.</p>`
    },
    'samburu': {
        title: 'Samburu National Reserve',
        content: `<p>Samburu National Reserve is located in northern Kenya and is known for its unique wildlife not found in other parts of Kenya, including the Grevy's zebra, Somali ostrich, and gerenuk.</p>
        <p><strong>Best Time to Visit:</strong> June to October and December to March for the best wildlife viewing conditions.</p>
        <p><strong>Key Activities:</strong> Game drives, bird watching, cultural visits to Samburu villages, and photography.</p>
        <p><strong>Travel Tips:</strong> The reserve can be very hot, so bring light clothing, a hat, and plenty of water. The roads can be rough, so a 4x4 vehicle is recommended.</p>`
    },
    'nakuru': {
        title: 'Lake Nakuru National Park',
        content: `<p>Lake Nakuru National Park is famous for its flamingos that gather along the lake shore, as well as its population of rhinos. The park covers 188 square km around Lake Nakuru.</p>
        <p><strong>Best Time to Visit:</strong> June to March for the best bird watching, though the park is good for wildlife viewing year-round.</p>
        <p><strong>Key Activities:</strong> Bird watching, game drives, photography, and visiting the Makalia Falls.</p>
        <p><strong>Travel Tips:</strong> Bring binoculars for bird watching. The park can be visited as a day trip from Nairobi.</p>`
    }
};

// Function to show destination information
function showDestination(destinationId) {
    const destinationInfo = document.getElementById('destination-info');
    const destination = destinations[destinationId];
    
    if (destination) {
        destinationInfo.innerHTML = `
            <h3>${destination.title}</h3>
            ${destination.content}
        `;
    }
}

// Form submission handling
document.getElementById('feedback-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your feedback! Your experience has been recorded.');
    this.reset();
});