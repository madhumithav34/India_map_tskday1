const states = {

    "Andhra Pradesh":{
        capital:"Amaravati",
        population:"53 Million",
        language:"Telugu",
        tourist:"Tirupati, Araku Valley"
    },

    "Arunachal Pradesh":{
        capital:"Itanagar",
        population:"1.5 Million",
        language:"English",
        tourist:"Tawang, Ziro Valley"
    },

    "Assam":{
        capital:"Dispur",
        population:"35 Million",
        language:"Assamese",
        tourist:"Kaziranga, Majuli"
    },

    "Bihar":{
        capital:"Patna",
        population:"128 Million",
        language:"Hindi",
        tourist:"Bodh Gaya, Nalanda"
    },

    "Chhattisgarh":{
        capital:"Raipur",
        population:"30 Million",
        language:"Hindi",
        tourist:"Chitrakote Falls, Tirathgarh Falls"
    },

    "Goa":{
        capital:"Panaji",
        population:"1.5 Million",
        language:"Konkani",
        tourist:"Calangute Beach, Baga Beach"
    },

    "Gujarat":{
        capital:"Gandhinagar",
        population:"70 Million",
        language:"Gujarati",
        tourist:"Statue of Unity, Gir National Park"
    },

    "Haryana":{
        capital:"Chandigarh",
        population:"29 Million",
        language:"Hindi",
        tourist:"Kurukshetra, Sultanpur Bird Sanctuary"
    },

    "Himachal Pradesh":{
        capital:"Shimla",
        population:"7 Million",
        language:"Hindi",
        tourist:"Manali, Shimla"
    },

    "Jharkhand":{
        capital:"Ranchi",
        population:"40 Million",
        language:"Hindi",
        tourist:"Hundru Falls, Betla National Park"
    },

    "Karnataka":{
        capital:"Bengaluru",
        population:"68 Million",
        language:"Kannada",
        tourist:"Mysuru, Coorg"
    },

    "Kerala":{
        capital:"Thiruvananthapuram",
        population:"35 Million",
        language:"Malayalam",
        tourist:"Munnar, Alappuzha"
    },

    "Madhya Pradesh":{
        capital:"Bhopal",
        population:"85 Million",
        language:"Hindi",
        tourist:"Khajuraho, Sanchi"
    },

    "Maharashtra":{
        capital:"Mumbai",
        population:"125 Million",
        language:"Marathi",
        tourist:"Gateway of India, Ajanta Caves"
    },

    "Manipur":{
        capital:"Imphal",
        population:"3 Million",
        language:"Meitei",
        tourist:"Loktak Lake, Kangla Fort"
    },

    "Meghalaya":{
        capital:"Shillong",
        population:"4 Million",
        language:"English",
        tourist:"Cherrapunji, Dawki"
    },

    "Mizoram":{
        capital:"Aizawl",
        population:"1.3 Million",
        language:"Mizo",
        tourist:"Reiek, Vantawng Falls"
    },

    "Nagaland":{
        capital:"Kohima",
        population:"2 Million",
        language:"English",
        tourist:"Dzukou Valley, Kohima"
    },

    "Odisha":{
        capital:"Bhubaneswar",
        population:"46 Million",
        language:"Odia",
        tourist:"Puri, Konark Sun Temple"
    },

    "Punjab":{
        capital:"Chandigarh",
        population:"30 Million",
        language:"Punjabi",
        tourist:"Golden Temple, Wagah Border"
    },

    "Rajasthan":{
        capital:"Jaipur",
        population:"81 Million",
        language:"Hindi",
        tourist:"Jaipur, Udaipur"
    },

    "Sikkim":{
        capital:"Gangtok",
        population:"0.7 Million",
        language:"Nepali",
        tourist:"Tsomgo Lake, Nathula Pass"
    },

    "Tamil Nadu":{
        capital:"Chennai",
        population:"78 Million",
        language:"Tamil",
        tourist:"Ooty, Kodaikanal"
    },

    "Telangana":{
        capital:"Hyderabad",
        population:"40 Million",
        language:"Telugu",
        tourist:"Charminar, Ramoji Film City"
    },

    "Tripura":{
        capital:"Agartala",
        population:"4 Million",
        language:"Bengali",
        tourist:"Ujjayanta Palace, Neermahal"
    },

    "Uttar Pradesh":{
        capital:"Lucknow",
        population:"240 Million",
        language:"Hindi",
        tourist:"Taj Mahal, Varanasi"
    },

    "Uttarakhand":{
        capital:"Dehradun",
        population:"11 Million",
        language:"Hindi",
        tourist:"Kedarnath, Nainital"
    },

    "West Bengal":{
        capital:"Kolkata",
        population:"100 Million",
        language:"Bengali",
        tourist:"Darjeeling, Sundarbans"
    }

};

function showState(name){

    let s = states[name];

    document.getElementById("info").innerHTML = `
        <h2>${name}</h2>
        <p><b>Capital:</b> ${s.capital}</p>
        <p><b>Population:</b> ${s.population}</p>
        <p><b>Language:</b> ${s.language}</p>
        <p><b>Tourist Places:</b> ${s.tourist}</p>
    `;
}