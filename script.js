// --- DOM ELEMENTS ---
const monthDisplay = document.getElementById('month-display');
const daysGrid = document.getElementById('days-grid');
const prevMonthBtn = document.getElementById('prev-month');
const nextMonthBtn = document.getElementById('next-month');

const timeContainer = document.getElementById('time-container');
const timePicker = document.getElementById('time-picker');
const confirmDatetimeBtn = document.getElementById('confirm-datetime-btn');

const step2 = document.getElementById('step-2');
const step3 = document.getElementById('step-3');
const selectedDateText = document.getElementById('selected-date-text');
const restaurantGrid = document.getElementById('restaurant-grid');

const summaryRestaurant = document.getElementById('summary-restaurant');
const summaryDate = document.getElementById('summary-date');
const whatsappLink = document.getElementById('whatsapp-link');

// --- STATE VARIABLES ---
let currentDate = new Date();
let selectedDate = null;
let formattedDateString = "";
let formattedTimeString = "";

// PHONE NUMBER 
const MY_PHONE_NUMBER = "85260805756"; 

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// --- CALENDAR LOGIC ---
function renderCalendar() {
    daysGrid.innerHTML = '';
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    monthDisplay.textContent = `${months[month]} ${year}`;
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Get today's date and set the time to midnight for accurate comparison
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Fill empty days before the 1st of the month
    for (let i = 0; i < firstDay; i++) {
        const emptyDiv = document.createElement('div');
        emptyDiv.classList.add('day', 'empty');
        daysGrid.appendChild(emptyDiv);
    }

    // Generate the days of the month
    for (let i = 1; i <= daysInMonth; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('day');
        dayDiv.textContent = i;
        
        const currentDayDate = new Date(year, month, i);

        // Check if the date is in the past
        if (currentDayDate < today) {
            dayDiv.classList.add('disabled');
        } else {
            // Only allow selection and clicking if it's today or in the future
            if (selectedDate && 
                selectedDate.getDate() === i && 
                selectedDate.getMonth() === month && 
                selectedDate.getFullYear() === year) {
                dayDiv.classList.add('selected');
            }

            dayDiv.addEventListener('click', () => selectDate(i, month, year));
        }

        daysGrid.appendChild(dayDiv);
    }
}

function selectDate(day, month, year) {
    selectedDate = new Date(year, month, day);
    renderCalendar(); 
    
    const suffix = (day % 10 === 1 && day !== 11) ? 'st' : 
                   (day % 10 === 2 && day !== 12) ? 'nd' : 
                   (day % 10 === 3 && day !== 13) ? 'rd' : 'th';
    
    formattedDateString = `${months[month]} ${day}${suffix}`;
    
    // Show time picker
    timeContainer.classList.remove('hidden');
    timeContainer.classList.add('fade-in');

    // Hide subsequent steps if they change the date
    step2.classList.add('hidden');
    step2.classList.remove('fade-in');
    step3.classList.add('hidden');
    step3.classList.remove('fade-in');
}

prevMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

// --- TIME & CONTINUE LOGIC ---
function format12HourTime(time24) {
    const [hours, minutes] = time24.split(':');
    let h = parseInt(hours, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12; // Convert 0 to 12
    return `${h}:${minutes} ${ampm}`;
}

confirmDatetimeBtn.addEventListener('click', () => {
    formattedTimeString = format12HourTime(timePicker.value);
    
    // Update the text in Step 2 to show Date + Time
    selectedDateText.textContent = `${formattedDateString} at ${formattedTimeString}`;
    
    // Show Step 2
    step2.classList.remove('hidden');
    step2.classList.add('fade-in');
    
    setTimeout(() => {
        step2.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
});

// --- RESTAURANT LOGIC ---
const restaurants = [
    {
        name: "Zenpachi",
        desc: "6/F, The Toy House, 100 Canton Road, TST",
        img: "https://i.imgur.com/hRg1Fnb.png",
        url: "https://zenpachi.com.hk/" 
    },
    {
        name: "Sukiyaki Nikuya",
        desc: "3/F, Zhongda Building, 38-40 Haiphong Road, TST",
        img: "https://i.imgur.com/AAOum8r.png",
        url: "https://inline.app/booking/-NdUoHPfY6U_faDaT-Kb:inline-live-3/-NdUoHbz3haj2EIEhcg2?language=en" 
    },
    {
        name: "NIKUSA 肉佐 (All-You-Can-Eat)",
        desc: "8/F, Soundwill Plaza II - Midtown, 1-29 Tang Lung Street, Causeway Bay",
        img: "https://i.imgur.com/5opTsro.png",
        url: "https://www.openrice.com/en/hongkong/r-nikusa%E8%82%89%E4%BD%90-causeway-bay-japanese-all-you-can-eat-r866604/reviews" 
    },
    {
        name: "樹 Sukiyaki Itsuki",
        desc: "1/F, 10-12 Chatham Court, TST",
        img: "https://i.imgur.com/McR1VLl.png",
        url: "https://inline.app/booking/-Mu93fEEgA8Yajw79bkn:inline-live-2/-Mu93g7yn-j6izudBhTk?language=en" 
    },
    {
        name: "Babu",
        desc: "G/F, 52 Tai Nan Street, Prince Edward",
        img: "https://i.imgur.com/4XyNQ7C.png",
        url: "https://www.openrice.com/en/hongkong/r-babu-prince-edward-japanese-hot-pot-r770452" 
    },
    {
        name: "Juji - Cotton Candy Kagoshima Kuroge A5 Wagyu Sukiyaki",
        desc: "1/F, Station 21, 21C Soy Street, Mong Kok",
        img: "https://i.imgur.com/BswNTm5.png",
        url: "https://www.openrice.com/en/hongkong/r-juji-cotton-candy-kagoshima-kuroge-a5-wagyu-sukiyaki-mong-kok-japanese-udon-r745807" 
    },
    {
        name: "Saburo Japanese Yakiniku",
        desc: "Shop 3, G/F, H Zentre, 15 Middle Road, TST",
        img: "https://i.imgur.com/qnH07Wq.png",
        url: "https://inline.app/booking/-MbEgmzE_UrpfT37mUoF:inline-live-2?language=en" 
    },
    {
        name: "Nabe One (All-You-Can-Eat)",
        desc: "Shop L501, 5/F, The ONE, 100 Nathan Road, TST",
        img: "https://i.imgur.com/cBtZmcX.png",
        url: "https://www.openrice.com/en/hongkong/r-nabe-one-tsim-sha-tsui-japanese-hot-pot-r900863" 
    }
];

function renderRestaurants() {
    restaurants.forEach(rest => {
        const card = document.createElement('div');
        card.classList.add('restaurant-card');
        
        card.innerHTML = `
            <img src="${rest.img}" alt="${rest.name}" class="restaurant-img">
            <div class="restaurant-info">
                <div class="restaurant-name">${rest.name}</div>
                <div class="restaurant-desc">${rest.desc}</div>
                <div class="button-group">
                    <a href="${rest.url}" target="_blank" class="details-btn">Restaurant Details</a>
                    <button class="pick-btn" onclick="confirmChoice('${rest.name}')">Pick This One! 🥰</button>
                </div>
            </div>
        `;
        
        restaurantGrid.appendChild(card);
    });
}

// --- STEP 3 LOGIC ---
window.confirmChoice = function(restaurantName) {
    summaryRestaurant.textContent = restaurantName;
    summaryDate.textContent = `${formattedDateString} at ${formattedTimeString}`;

    // WhatsApp Message
    const message = `Hey! Let's go to ${restaurantName} for shabu shabu on ${formattedDateString} at ${formattedTimeString}!😏 `;
    const encodedMessage = encodeURIComponent(message);
    whatsappLink.href = `https://api.whatsapp.com/send?phone=85260805756&text=${encodedMessage}`;

    step3.classList.remove('hidden');
    step3.classList.add('fade-in');

    setTimeout(() => {
        step3.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
};

// Initialize
renderCalendar();
renderRestaurants();
