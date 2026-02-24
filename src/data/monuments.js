import taj from "../images/taj.jpg";
import charminar from "../images/charminar.jpg";
import hampi from "../images/hampi.jpg";
import redfort from "../images/redfort.jpg";
import qutub from "../images/qutub.jpg";
import gateway from "../images/gateway.jpg";
import mysore from "../images/mysore.jpg";
import konark from "../images/konark.jpg";
import meenakshi from "../images/meenakshi.jpg";
import indiaGate from "../images/indiagate.jpg";
import hawa from "../images/hawamahal.jpg";
import golden from "../images/goldentemple.jpg";

const monuments = [
  {
    id: 1,
    name: "Taj Mahal",
    location: "Agra",
    description: "Symbol of love built by Shah Jahan in 1632.",
    history:
      "The Taj Mahal was commissioned by Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal. Construction began in 1632 and took around 20 years to complete.",
    architecture:
      "Built using white marble with intricate carvings, Persian and Islamic architectural influences, and beautiful symmetrical gardens.",
    bestTime: "October to March",
    facts:
      "It changes color depending on sunlight and is one of the Seven Wonders of the World.",
    image: taj,
  },
  {
    id: 2,
    name: "Charminar",
    location: "Hyderabad",
    description: "Historic mosque built in 1591.",
    history:
      "The Charminar was built in 1591 by Muhammad Quli Qutb Shah to mark the end of a deadly plague and to celebrate the foundation of Hyderabad.",
    architecture:
      "Designed in Indo-Islamic style with four grand arches and four tall minarets, constructed using limestone and granite with detailed stucco decorations.",
    bestTime: "October to February",
    facts:
      "The name means 'Four Towers' and it stands at the center of the old city near the famous Laad Bazaar.",
    image: charminar,
  },
  {
    id: 3,
    name: "Hampi",
    location: "Karnataka",
    description: "UNESCO World Heritage Site with ancient temples.",
    history:
      "Hampi was the capital of the Vijayanagara Empire in the 14th century and was once one of the richest cities in the world before its destruction in 1565.",
    architecture:
      "Known for grand temples, stone chariots, musical pillars, and massive boulder landscapes reflecting Dravidian architecture.",
    bestTime: "November to February",
    facts:
      "Hampi is a UNESCO World Heritage Site famous for the iconic stone chariot in the Vittala Temple complex.",
    image: hampi,
  },
  {
    id: 4,
    name: "Red Fort",
    location: "Delhi",
    description: "Historic Mughal fort built in 1648.",
    history:
      "Built by Mughal Emperor Shah Jahan in 1648 when he shifted his capital from Agra to Delhi, it served as the residence of Mughal emperors.",
    architecture:
      "Constructed using red sandstone with Mughal, Persian, and Timurid design elements including Diwan-i-Aam and Diwan-i-Khas halls.",
    bestTime: "October to March",
    facts:
      "India’s Prime Minister hoists the national flag here every Independence Day.",
    image: redfort,
  },
  {
    id: 5,
    name: "Qutub Minar",
    location: "Delhi",
    description: "Tallest brick minaret in the world.",
    history:
      "Qutub Minar was started in 1193 by Qutb-ud-din Aibak after the defeat of Delhi's last Hindu kingdom and completed by his successors.",
    architecture:
      "A 73-meter tall tower made of red sandstone and marble with five distinct stories and Quranic inscriptions carved on its walls.",
    bestTime: "October to March",
    facts:
      "It is a UNESCO World Heritage Site and the tallest brick minaret in the world.",
    image: qutub,
  },
  {
    id: 6,
    name: "Gateway of India",
    location: "Mumbai",
    description: "Iconic arch monument built in 1924.",
    history:
      "Built in 1924 to commemorate the visit of King George V and Queen Mary to India in 1911 during British rule.",
    architecture:
      "Constructed in Indo-Saracenic style using basalt stone, standing 26 meters tall facing the Arabian Sea.",
    bestTime: "November to February",
    facts:
      "It was the departure point of the last British troops leaving India in 1948.",
    image: gateway,
  },
  {
    id: 7,
    name: "Mysore Palace",
    location: "Karnataka",
    description: "Royal residence of the Wodeyar dynasty.",
    history:
      "Rebuilt in 1912 after a fire destroyed the original wooden palace, it served as the royal residence of the Wodeyar family.",
    architecture:
      "Designed in Indo-Saracenic style combining Hindu, Muslim, Rajput, and Gothic elements with grand domes and arches.",
    bestTime: "October to February",
    facts:
      "The palace is illuminated with nearly 100,000 lights during festivals like Dussehra.",
    image: mysore,
  },
  {
    id: 8,
    name: "Konark Sun Temple",
    location: "Odisha",
    description: "13th-century temple dedicated to the Sun God.",
    history:
      "Built in the 13th century by King Narasimhadeva I of the Eastern Ganga dynasty to honor the Sun God Surya.",
    architecture:
      "Designed as a massive stone chariot with 24 intricately carved wheels and seven horses symbolizing the Sun God's movement.",
    bestTime: "October to February",
    facts:
      "It is a UNESCO World Heritage Site and a masterpiece of ancient Indian architecture.",
    image: konark,
  },
  {
    id: 9,
    name: "Meenakshi Temple",
    location: "Madurai",
    description: "Famous Dravidian-style temple.",
    history:
      "The temple dates back to ancient times and was rebuilt in the 16th century by the Nayak rulers of Madurai.",
    architecture:
      "Known for its towering gopurams covered with thousands of colorful sculptures of gods, goddesses, and mythical figures.",
    bestTime: "October to March",
    facts:
      "The temple complex has 14 majestic towers and a thousand-pillar hall.",
    image: meenakshi,
  },
  {
    id: 10,
    name: "India Gate",
    location: "Delhi",
    description: "War memorial built in 1931.",
    history:
      "Built in 1931 to honor Indian soldiers who died during World War I and other wars.",
    architecture:
      "Designed by Sir Edwin Lutyens, it is a 42-meter-high sandstone arch inspired by the Arc de Triomphe.",
    bestTime: "November to March",
    facts:
      "The Amar Jawan Jyoti flame burns continuously in memory of fallen soldiers.",
    image: indiaGate,
  },
  {
    id: 11,
    name: "Hawa Mahal",
    location: "Jaipur",
    description: "Palace of winds with 953 windows.",
    history:
      "Built in 1799 by Maharaja Sawai Pratap Singh as an extension of the City Palace for royal women.",
    architecture:
      "Constructed using pink sandstone with 953 small windows called jharokhas that allow air circulation and privacy.",
    bestTime: "October to March",
    facts:
      "Its honeycomb design keeps the palace naturally cool even in Rajasthan’s heat.",
    image: hawa,
  },
  {
    id: 12,
    name: "Golden Temple",
    location: "Amritsar",
    description: "Sacred Sikh shrine built in 1604.",
    history:
      "Founded in 1604 by Guru Arjan Dev, the Golden Temple is the holiest shrine of Sikhism.",
    architecture:
      "Covered with gold plating and surrounded by the sacred Amrit Sarovar lake, blending Islamic and Hindu architectural styles.",
    bestTime: "October to March",
    facts:
      "It serves free meals to over 100,000 people daily through its community kitchen called Langar.",
    image: golden,
  },
];

export default monuments;