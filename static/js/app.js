// Weather Forecast App - Main JavaScript

// State
let currentCity = 'Dhaka';

// Country and Cities Data - Comprehensive List
const countryCities = {
    'AF': { name: 'Afghanistan', cities: ['Kabul', 'Kandahar', 'Herat', 'Mazar-i-Sharif'] },
    'AL': { name: 'Albania', cities: ['Tirana', 'Durres', 'Vlore', 'Shkoder'] },
    'DZ': { name: 'Algeria', cities: ['Algiers', 'Oran', 'Constantine', 'Annaba'] },
    'AR': { name: 'Argentina', cities: ['Buenos Aires', 'Cordoba', 'Rosario', 'Mendoza'] },
    'AM': { name: 'Armenia', cities: ['Yerevan', 'Gyumri', 'Vanadzor'] },
    'AU': { name: 'Australia', cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Gold Coast', 'Canberra'] },
    'AT': { name: 'Austria', cities: ['Vienna', 'Graz', 'Linz', 'Salzburg', 'Innsbruck'] },
    'AZ': { name: 'Azerbaijan', cities: ['Baku', 'Ganja', 'Sumqayit'] },
    'BH': { name: 'Bahrain', cities: ['Manama', 'Riffa', 'Muharraq'] },
    'BD': { name: 'Bangladesh', cities: ['Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi', 'Khulna', 'Barisal', 'Rangpur'] },
    'BY': { name: 'Belarus', cities: ['Minsk', 'Gomel', 'Mogilev', 'Vitebsk'] },
    'BE': { name: 'Belgium', cities: ['Brussels', 'Antwerp', 'Ghent', 'Bruges', 'Liege'] },
    'BZ': { name: 'Belize', cities: ['Belize City', 'San Ignacio', 'Orange Walk'] },
    'BO': { name: 'Bolivia', cities: ['La Paz', 'Santa Cruz', 'Cochabamba', 'Sucre'] },
    'BA': { name: 'Bosnia and Herzegovina', cities: ['Sarajevo', 'Banja Luka', 'Tuzla', 'Mostar'] },
    'BR': { name: 'Brazil', cities: ['Sao Paulo', 'Rio de Janeiro', 'Brasilia', 'Salvador', 'Fortaleza', 'Belo Horizonte'] },
    'BN': { name: 'Brunei', cities: ['Bandar Seri Begawan', 'Kuala Belait', 'Seria'] },
    'BG': { name: 'Bulgaria', cities: ['Sofia', 'Plovdiv', 'Varna', 'Burgas'] },
    'KH': { name: 'Cambodia', cities: ['Phnom Penh', 'Siem Reap', 'Battambang', 'Sihanoukville'] },
    'CM': { name: 'Cameroon', cities: ['Douala', 'Yaounde', 'Garoua', 'Bamenda'] },
    'CA': { name: 'Canada', cities: ['Toronto', 'Montreal', 'Vancouver', 'Calgary', 'Edmonton', 'Ottawa', 'Winnipeg'] },
    'CL': { name: 'Chile', cities: ['Santiago', 'Valparaiso', 'Concepcion', 'La Serena'] },
    'CN': { name: 'China', cities: ['Beijing', 'Shanghai', 'Guangzhou', 'Shenzhen', 'Chengdu', 'Hangzhou', 'Wuhan', 'Xian'] },
    'CO': { name: 'Colombia', cities: ['Bogota', 'Medellin', 'Cali', 'Barranquilla', 'Cartagena'] },
    'CR': { name: 'Costa Rica', cities: ['San Jose', 'Limon', 'Alajuela', 'Heredia'] },
    'HR': { name: 'Croatia', cities: ['Zagreb', 'Split', 'Rijeka', 'Dubrovnik'] },
    'CU': { name: 'Cuba', cities: ['Havana', 'Santiago de Cuba', 'Camaguey', 'Holguin'] },
    'CY': { name: 'Cyprus', cities: ['Nicosia', 'Limassol', 'Larnaca', 'Paphos'] },
    'CZ': { name: 'Czech Republic', cities: ['Prague', 'Brno', 'Ostrava', 'Plzen'] },
    'DK': { name: 'Denmark', cities: ['Copenhagen', 'Aarhus', 'Odense', 'Aalborg'] },
    'DO': { name: 'Dominican Republic', cities: ['Santo Domingo', 'Santiago', 'La Romana', 'Punta Cana'] },
    'EC': { name: 'Ecuador', cities: ['Quito', 'Guayaquil', 'Cuenca', 'Manta'] },
    'EG': { name: 'Egypt', cities: ['Cairo', 'Alexandria', 'Giza', 'Luxor', 'Aswan'] },
    'SV': { name: 'El Salvador', cities: ['San Salvador', 'Santa Ana', 'San Miguel'] },
    'EE': { name: 'Estonia', cities: ['Tallinn', 'Tartu', 'Narva', 'Parnu'] },
    'ET': { name: 'Ethiopia', cities: ['Addis Ababa', 'Dire Dawa', 'Mekele', 'Gondar'] },
    'FI': { name: 'Finland', cities: ['Helsinki', 'Espoo', 'Tampere', 'Vantaa', 'Turku'] },
    'FR': { name: 'France', cities: ['Paris', 'Marseille', 'Lyon', 'Toulouse', 'Nice', 'Nantes', 'Strasbourg'] },
    'GE': { name: 'Georgia', cities: ['Tbilisi', 'Batumi', 'Kutaisi', 'Rustavi'] },
    'DE': { name: 'Germany', cities: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt', 'Cologne', 'Stuttgart', 'Dusseldorf'] },
    'GH': { name: 'Ghana', cities: ['Accra', 'Kumasi', 'Tamale', 'Takoradi'] },
    'GR': { name: 'Greece', cities: ['Athens', 'Thessaloniki', 'Patras', 'Heraklion', 'Santorini'] },
    'GT': { name: 'Guatemala', cities: ['Guatemala City', 'Antigua', 'Quetzaltenango'] },
    'HN': { name: 'Honduras', cities: ['Tegucigalpa', 'San Pedro Sula', 'La Ceiba'] },
    'HK': { name: 'Hong Kong', cities: ['Hong Kong', 'Kowloon', 'Tsuen Wan'] },
    'HU': { name: 'Hungary', cities: ['Budapest', 'Debrecen', 'Szeged', 'Miskolc'] },
    'IS': { name: 'Iceland', cities: ['Reykjavik', 'Kopavogur', 'Hafnarfjordur'] },
    'IN': { name: 'India', cities: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad'] },
    'ID': { name: 'Indonesia', cities: ['Jakarta', 'Surabaya', 'Bandung', 'Medan', 'Bali', 'Yogyakarta'] },
    'IR': { name: 'Iran', cities: ['Tehran', 'Mashhad', 'Isfahan', 'Shiraz', 'Tabriz'] },
    'IQ': { name: 'Iraq', cities: ['Baghdad', 'Basra', 'Mosul', 'Erbil'] },
    'IE': { name: 'Ireland', cities: ['Dublin', 'Cork', 'Limerick', 'Galway'] },
    'IL': { name: 'Israel', cities: ['Jerusalem', 'Tel Aviv', 'Haifa', 'Eilat'] },
    'IT': { name: 'Italy', cities: ['Rome', 'Milan', 'Naples', 'Turin', 'Florence', 'Venice', 'Bologna'] },
    'JM': { name: 'Jamaica', cities: ['Kingston', 'Montego Bay', 'Spanish Town'] },
    'JP': { name: 'Japan', cities: ['Tokyo', 'Osaka', 'Kyoto', 'Yokohama', 'Nagoya', 'Sapporo', 'Fukuoka', 'Kobe'] },
    'JO': { name: 'Jordan', cities: ['Amman', 'Zarqa', 'Irbid', 'Aqaba', 'Petra'] },
    'KZ': { name: 'Kazakhstan', cities: ['Almaty', 'Nur-Sultan', 'Shymkent', 'Karaganda'] },
    'KE': { name: 'Kenya', cities: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru'] },
    'KW': { name: 'Kuwait', cities: ['Kuwait City', 'Hawalli', 'Salmiya'] },
    'KG': { name: 'Kyrgyzstan', cities: ['Bishkek', 'Osh', 'Jalal-Abad'] },
    'LA': { name: 'Laos', cities: ['Vientiane', 'Luang Prabang', 'Pakse'] },
    'LV': { name: 'Latvia', cities: ['Riga', 'Daugavpils', 'Liepaja'] },
    'LB': { name: 'Lebanon', cities: ['Beirut', 'Tripoli', 'Sidon', 'Tyre'] },
    'LY': { name: 'Libya', cities: ['Tripoli', 'Benghazi', 'Misrata'] },
    'LT': { name: 'Lithuania', cities: ['Vilnius', 'Kaunas', 'Klaipeda'] },
    'LU': { name: 'Luxembourg', cities: ['Luxembourg City', 'Esch-sur-Alzette'] },
    'MO': { name: 'Macau', cities: ['Macau'] },
    'MK': { name: 'North Macedonia', cities: ['Skopje', 'Bitola', 'Kumanovo'] },
    'MY': { name: 'Malaysia', cities: ['Kuala Lumpur', 'George Town', 'Johor Bahru', 'Malacca', 'Ipoh'] },
    'MV': { name: 'Maldives', cities: ['Male', 'Addu City'] },
    'MT': { name: 'Malta', cities: ['Valletta', 'Birkirkara', 'Sliema'] },
    'MX': { name: 'Mexico', cities: ['Mexico City', 'Guadalajara', 'Monterrey', 'Cancun', 'Tijuana', 'Puebla'] },
    'MD': { name: 'Moldova', cities: ['Chisinau', 'Tiraspol', 'Balti'] },
    'MC': { name: 'Monaco', cities: ['Monaco'] },
    'MN': { name: 'Mongolia', cities: ['Ulaanbaatar', 'Erdenet', 'Darkhan'] },
    'ME': { name: 'Montenegro', cities: ['Podgorica', 'Niksic', 'Budva'] },
    'MA': { name: 'Morocco', cities: ['Casablanca', 'Rabat', 'Marrakech', 'Fes', 'Tangier'] },
    'MM': { name: 'Myanmar', cities: ['Yangon', 'Mandalay', 'Naypyidaw', 'Bagan'] },
    'NP': { name: 'Nepal', cities: ['Kathmandu', 'Pokhara', 'Lalitpur', 'Biratnagar'] },
    'NL': { name: 'Netherlands', cities: ['Amsterdam', 'Rotterdam', 'The Hague', 'Utrecht', 'Eindhoven'] },
    'NZ': { name: 'New Zealand', cities: ['Auckland', 'Wellington', 'Christchurch', 'Hamilton', 'Queenstown'] },
    'NI': { name: 'Nicaragua', cities: ['Managua', 'Leon', 'Granada'] },
    'NG': { name: 'Nigeria', cities: ['Lagos', 'Abuja', 'Kano', 'Ibadan', 'Port Harcourt'] },
    'NO': { name: 'Norway', cities: ['Oslo', 'Bergen', 'Trondheim', 'Stavanger'] },
    'OM': { name: 'Oman', cities: ['Muscat', 'Salalah', 'Sohar'] },
    'PK': { name: 'Pakistan', cities: ['Karachi', 'Lahore', 'Islamabad', 'Faisalabad', 'Rawalpindi', 'Multan'] },
    'PS': { name: 'Palestine', cities: ['Gaza', 'Ramallah', 'Hebron', 'Nablus'] },
    'PA': { name: 'Panama', cities: ['Panama City', 'Colon', 'David'] },
    'PY': { name: 'Paraguay', cities: ['Asuncion', 'Ciudad del Este', 'Encarnacion'] },
    'PE': { name: 'Peru', cities: ['Lima', 'Cusco', 'Arequipa', 'Trujillo'] },
    'PH': { name: 'Philippines', cities: ['Manila', 'Quezon City', 'Davao', 'Cebu', 'Makati'] },
    'PL': { name: 'Poland', cities: ['Warsaw', 'Krakow', 'Wroclaw', 'Poznan', 'Gdansk'] },
    'PT': { name: 'Portugal', cities: ['Lisbon', 'Porto', 'Braga', 'Faro', 'Coimbra'] },
    'PR': { name: 'Puerto Rico', cities: ['San Juan', 'Ponce', 'Caguas'] },
    'QA': { name: 'Qatar', cities: ['Doha', 'Al Wakrah', 'Al Rayyan'] },
    'RO': { name: 'Romania', cities: ['Bucharest', 'Cluj-Napoca', 'Timisoara', 'Iasi', 'Brasov'] },
    'RU': { name: 'Russia', cities: ['Moscow', 'Saint Petersburg', 'Novosibirsk', 'Yekaterinburg', 'Kazan', 'Sochi'] },
    'RW': { name: 'Rwanda', cities: ['Kigali', 'Butare', 'Gisenyi'] },
    'SA': { name: 'Saudi Arabia', cities: ['Riyadh', 'Jeddah', 'Mecca', 'Medina', 'Dammam'] },
    'SN': { name: 'Senegal', cities: ['Dakar', 'Touba', 'Thies'] },
    'RS': { name: 'Serbia', cities: ['Belgrade', 'Novi Sad', 'Nis'] },
    'SG': { name: 'Singapore', cities: ['Singapore'] },
    'SK': { name: 'Slovakia', cities: ['Bratislava', 'Kosice', 'Presov'] },
    'SI': { name: 'Slovenia', cities: ['Ljubljana', 'Maribor', 'Celje'] },
    'ZA': { name: 'South Africa', cities: ['Johannesburg', 'Cape Town', 'Durban', 'Pretoria', 'Port Elizabeth'] },
    'KR': { name: 'South Korea', cities: ['Seoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon', 'Gwangju'] },
    'ES': { name: 'Spain', cities: ['Madrid', 'Barcelona', 'Valencia', 'Seville', 'Bilbao', 'Malaga', 'Granada'] },
    'LK': { name: 'Sri Lanka', cities: ['Colombo', 'Kandy', 'Galle', 'Jaffna'] },
    'SE': { name: 'Sweden', cities: ['Stockholm', 'Gothenburg', 'Malmo', 'Uppsala'] },
    'CH': { name: 'Switzerland', cities: ['Zurich', 'Geneva', 'Basel', 'Bern', 'Lausanne'] },
    'SY': { name: 'Syria', cities: ['Damascus', 'Aleppo', 'Homs', 'Latakia'] },
    'TW': { name: 'Taiwan', cities: ['Taipei', 'Kaohsiung', 'Taichung', 'Tainan'] },
    'TJ': { name: 'Tajikistan', cities: ['Dushanbe', 'Khujand', 'Kulob'] },
    'TZ': { name: 'Tanzania', cities: ['Dar es Salaam', 'Dodoma', 'Mwanza', 'Zanzibar'] },
    'TH': { name: 'Thailand', cities: ['Bangkok', 'Chiang Mai', 'Phuket', 'Pattaya', 'Krabi'] },
    'TN': { name: 'Tunisia', cities: ['Tunis', 'Sfax', 'Sousse'] },
    'TR': { name: 'Turkey', cities: ['Istanbul', 'Ankara', 'Izmir', 'Antalya', 'Bursa', 'Adana'] },
    'TM': { name: 'Turkmenistan', cities: ['Ashgabat', 'Turkmenabat', 'Dasoguz'] },
    'UG': { name: 'Uganda', cities: ['Kampala', 'Gulu', 'Lira'] },
    'UA': { name: 'Ukraine', cities: ['Kyiv', 'Kharkiv', 'Odessa', 'Dnipro', 'Lviv'] },
    'AE': { name: 'United Arab Emirates', cities: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman'] },
    'GB': { name: 'United Kingdom', cities: ['London', 'Manchester', 'Birmingham', 'Leeds', 'Glasgow', 'Liverpool', 'Edinburgh'] },
    'US': { name: 'United States', cities: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Miami', 'Seattle', 'Boston', 'Las Vegas'] },
    'UY': { name: 'Uruguay', cities: ['Montevideo', 'Salto', 'Paysandu'] },
    'UZ': { name: 'Uzbekistan', cities: ['Tashkent', 'Samarkand', 'Bukhara', 'Khiva'] },
    'VE': { name: 'Venezuela', cities: ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto'] },
    'VN': { name: 'Vietnam', cities: ['Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Hue', 'Nha Trang'] },
    'YE': { name: 'Yemen', cities: ['Sanaa', 'Aden', 'Taiz'] },
    'ZM': { name: 'Zambia', cities: ['Lusaka', 'Kitwe', 'Ndola'] },
    'ZW': { name: 'Zimbabwe', cities: ['Harare', 'Bulawayo', 'Mutare'] }
};

// DOM Elements
const countrySelect = document.getElementById('countrySelect');
const citySelect = document.getElementById('citySelect');
const searchBtn = document.getElementById('searchBtn');
const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');
const errorMessage = document.getElementById('errorMessage');
const weatherContent = document.getElementById('weatherContent');
const currentWeather = document.getElementById('currentWeather');
const hourlyForecast = document.getElementById('hourlyForecast');
const weeklyForecast = document.getElementById('weeklyForecast');

// Populate country dropdown
function populateCountries() {
    countrySelect.innerHTML = '<option value="">Select Country</option>';
    Object.keys(countryCities).forEach(code => {
        const option = document.createElement('option');
        option.value = code;
        option.textContent = countryCities[code].name;
        if (code === 'BD') {
            option.selected = true;
        }
        countrySelect.appendChild(option);
    });
}

// Populate city dropdown based on country
function populateCities(countryCode) {
    citySelect.innerHTML = '<option value="">Select City</option>';

    if (countryCode && countryCities[countryCode]) {
        countryCities[countryCode].cities.forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            if (countryCode === 'BD' && city === 'Dhaka') {
                option.selected = true;
            }
            citySelect.appendChild(option);
        });
    }
}

// Event Listeners
countrySelect.addEventListener('change', (e) => {
    const countryCode = e.target.value;
    populateCities(countryCode);
});

citySelect.addEventListener('change', (e) => {
    const city = e.target.value;
    if (city) {
        currentCity = city;
        fetchAllWeatherData(city);
    }
});

searchBtn.addEventListener('click', () => {
    const city = citySelect.value;
    if (city) {
        currentCity = city;
        fetchAllWeatherData(city);
    }
});

// Initialize with default city
window.addEventListener('DOMContentLoaded', () => {
    populateCountries();
    populateCities('BD'); // Bangladesh
    fetchAllWeatherData(currentCity);
});

// Fetch all weather data
async function fetchAllWeatherData(city) {
    showLoading();
    hideError();
    hideWeatherContent();

    try {
        const [current, hourly, weekly] = await Promise.all([
            fetchCurrentWeather(city),
            fetchHourlyForecast(city),
            fetchWeeklyForecast(city)
        ]);

        if (current && hourly && weekly) {
            displayCurrentWeather(current);
            displayHourlyForecast(hourly);
            displayWeeklyForecast(weekly);
            showWeatherContent();
        }
    } catch (error) {
        showError(error.message || 'Failed to fetch weather data');
    } finally {
        hideLoading();
    }
}

// API Calls
async function fetchCurrentWeather(city) {
    try {
        const response = await fetch(`/api/weather/current/?city=${encodeURIComponent(city)}`);
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to fetch current weather');
        }
        return await response.json();
    } catch (error) {
        throw error;
    }
}

async function fetchHourlyForecast(city) {
    try {
        const response = await fetch(`/api/weather/hourly/?city=${encodeURIComponent(city)}`);
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to fetch hourly forecast');
        }
        return await response.json();
    } catch (error) {
        throw error;
    }
}

async function fetchWeeklyForecast(city) {
    try {
        const response = await fetch(`/api/weather/weekly/?city=${encodeURIComponent(city)}`);
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to fetch weekly forecast');
        }
        return await response.json();
    } catch (error) {
        throw error;
    }
}

// Display Functions
function displayCurrentWeather(data) {
    const weatherIconUrl = `https://openweathermap.org/img/wn/${data.icon}@4x.png`;

    currentWeather.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <!-- Main Weather Info -->
            <div class="text-center lg:text-left">
                <div class="flex items-center justify-center lg:justify-start mb-4">
                    <svg class="w-6 h-6 text-amber-gold mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    <h2 class="text-3xl font-bold text-white">${data.city}, ${data.country}</h2>
                </div>
                
                <div class="flex items-center justify-center lg:justify-start mb-6">
                    <img src="${weatherIconUrl}" alt="${data.description}" class="w-32 h-32 weather-icon">
                    <div>
                        <div class="text-7xl font-bold temp-gradient">${data.temperature}°</div>
                        <div class="text-xl text-gray-300 capitalize">${data.description}</div>
                    </div>
                </div>
                
                <div class="flex items-center justify-center lg:justify-start space-x-4 text-gray-300">
                    <div class="flex items-center">
                        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                        </svg>
                        <span>H: ${data.temp_max}°</span>
                    </div>
                    <div class="flex items-center">
                        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                        </svg>
                        <span>L: ${data.temp_min}°</span>
                    </div>
                    <div class="text-lg">Feels like ${data.feels_like}°</div>
                </div>
            </div>
            
            <!-- Weather Stats Grid -->
            <div class="grid grid-cols-2 gap-4">
                <div class="stat-card">
                    <div class="flex items-center mb-2">
                        <svg class="w-6 h-6 text-sky-blue mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path>
                        </svg>
                        <span class="text-gray-400 text-sm">Humidity</span>
                    </div>
                    <div class="text-2xl font-bold text-white">${data.humidity}%</div>
                </div>
                
                <div class="stat-card">
                    <div class="flex items-center mb-2">
                        <svg class="w-6 h-6 text-sky-blue mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                        </svg>
                        <span class="text-gray-400 text-sm">Wind Speed</span>
                    </div>
                    <div class="text-2xl font-bold text-white">${data.wind_speed} km/h</div>
                </div>
                
                <div class="stat-card">
                    <div class="flex items-center mb-2">
                        <svg class="w-6 h-6 text-sky-blue mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                        </svg>
                        <span class="text-gray-400 text-sm">Pressure</span>
                    </div>
                    <div class="text-2xl font-bold text-white">${data.pressure} hPa</div>
                </div>
                
                <div class="stat-card">
                    <div class="flex items-center mb-2">
                        <svg class="w-6 h-6 text-sky-blue mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                        </svg>
                        <span class="text-gray-400 text-sm">Visibility</span>
                    </div>
                    <div class="text-2xl font-bold text-white">${data.visibility} km</div>
                </div>
                
                <div class="stat-card">
                    <div class="flex items-center mb-2">
                        <svg class="w-6 h-6 text-amber-gold mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                        </svg>
                        <span class="text-gray-400 text-sm">Sunrise</span>
                    </div>
                    <div class="text-2xl font-bold text-white">${data.sunrise}</div>
                </div>
                
                <div class="stat-card">
                    <div class="flex items-center mb-2">
                        <svg class="w-6 h-6 text-sunset-orange mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                        </svg>
                        <span class="text-gray-400 text-sm">Sunset</span>
                    </div>
                    <div class="text-2xl font-bold text-white">${data.sunset}</div>
                </div>
            </div>
        </div>
    `;
}

function displayHourlyForecast(data) {
    const hourlyHTML = data.hourly.map((hour, index) => {
        const iconUrl = `https://openweathermap.org/img/wn/${hour.icon}@2x.png`;
        return `
            <div class="hourly-card hover-lift inline-block mr-4" style="animation-delay: ${index * 0.05}s">
                <div class="text-center">
                    <div class="text-gray-300 font-semibold mb-2">${hour.time}</div>
                    <img src="${iconUrl}" alt="${hour.description}" class="w-16 h-16 mx-auto mb-2">
                    <div class="text-2xl font-bold text-white mb-1">${hour.temperature}°</div>
                    <div class="text-sm text-gray-400 mb-2">${hour.description}</div>
                    <div class="flex items-center justify-center text-xs text-sky-blue">
                        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path>
                        </svg>
                        ${hour.pop}%
                    </div>
                </div>
            </div>
        `;
    }).join('');

    hourlyForecast.innerHTML = `<div class="flex pb-4">${hourlyHTML}</div>`;
}

function displayWeeklyForecast(data) {
    const weeklyHTML = data.daily.map((day, index) => {
        const iconUrl = `https://openweathermap.org/img/wn/${day.icon}@2x.png`;
        return `
            <div class="daily-card hover-lift slide-up" style="animation-delay: ${index * 0.1}s">
                <div class="text-center">
                    <div class="text-xl font-bold text-white mb-1">${day.day}</div>
                    <div class="text-sm text-gray-400 mb-3">${day.date}</div>
                    <img src="${iconUrl}" alt="${day.description}" class="w-20 h-20 mx-auto mb-3">
                    <div class="text-sm text-gray-300 capitalize mb-3">${day.description}</div>
                    <div class="flex items-center justify-center space-x-4 mb-3">
                        <div class="text-center">
                            <div class="text-xs text-gray-400">High</div>
                            <div class="text-2xl font-bold text-amber-gold">${day.temp_max}°</div>
                        </div>
                        <div class="text-center">
                            <div class="text-xs text-gray-400">Low</div>
                            <div class="text-2xl font-bold text-sky-blue">${day.temp_min}°</div>
                        </div>
                    </div>
                    <div class="flex items-center justify-between text-xs text-gray-400">
                        <div class="flex items-center">
                            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path>
                            </svg>
                            ${day.humidity}%
                        </div>
                        <div class="flex items-center">
                            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                            </svg>
                            ${day.wind_speed} km/h
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    weeklyForecast.innerHTML = weeklyHTML;
}

// UI State Functions
function showLoading() {
    loadingState.classList.remove('hidden');
}

function hideLoading() {
    loadingState.classList.add('hidden');
}

function showError(message) {
    errorMessage.textContent = message;
    errorState.classList.remove('hidden');
}

function hideError() {
    errorState.classList.add('hidden');
}

function showWeatherContent() {
    weatherContent.classList.remove('hidden');
}

function hideWeatherContent() {
    weatherContent.classList.add('hidden');
}
