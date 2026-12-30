// Edit this file to change the website's text, prices, photos and contacts.
const img = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const SITE = {
  brand: "Kavindu Perera",
  tagline: "Photography",

  // WhatsApp number: country code + number, digits only (no +, spaces or leading 0)
  whatsapp: "94700000000",
  phoneDisplay: "+94 70 000 0000",
  email: "hello@example.com",
  location: "Colombo, Sri Lanka",
  hours: "Mon – Sun, 9.00 AM – 7.00 PM",
  socials: [
    { name: "Instagram", url: "#" },
    { name: "Facebook", url: "#" },
    { name: "YouTube", url: "#" }
  ],

  hero: {
    eyebrow: "Wedding · Portrait · Event photographer",
    title: "Moments that stay",
    highlight: "forever.",
    text: "Natural, cinematic photography for couples, families and brands across Sri Lanka.",
    image: img("1519741497674-611481863552", 1800)
  },

  stats: [
    { value: 8, suffix: "+", label: "Years experience" },
    { value: 350, suffix: "+", label: "Sessions shot" },
    { value: 120, suffix: "+", label: "Weddings" }
  ],

  about: {
    title: "Hi, I'm Kavindu.",
    paragraphs: [
      "I am a Colombo-based photographer who loves honest emotion, soft light and simple, timeless frames.",
      "From the quiet moments before a wedding to the energy of a big event, I guide you gently so you can relax and be yourself."
    ],
    skills: ["Candid storytelling", "Cinematic editing", "Drone coverage", "Premium albums"],
    image: img("1452587925148-ce544e77e70d")
  },

  work: [
    { title: "The Vows", category: "Wedding", image: img("1511285560929-80b456fea0bc") },
    { title: "Golden Gaze", category: "Portrait", image: img("1534528741775-53994a69daeb") },
    { title: "Celebration Night", category: "Event", image: img("1492684223066-81342ee5ff30") },
    { title: "Misty Valley", category: "Nature", image: img("1506744038136-46273834b3fb") },
    { title: "Forever Begins", category: "Wedding", image: img("1583939003579-730e3918a45a") },
    { title: "Quiet Confidence", category: "Portrait", image: img("1507003211169-0a1dd7228f2d") },
    { title: "The Banquet", category: "Event", image: img("1511795409834-ef04bbd61622") },
    { title: "Morning Light", category: "Nature", image: img("1469474968028-56623f02e42e") }
  ],

  packages: [
    {
      name: "Silver", price: "LKR 35,000", note: "Portraits and small events",
      features: ["3 hours coverage", "1 photographer", "80 edited photos", "Online gallery"]
    },
    {
      name: "Gold", price: "LKR 85,000", note: "Engagements and functions", popular: true,
      features: ["8 hours coverage", "2 photographers", "250 edited photos", "30-page album", "Online gallery"]
    },
    {
      name: "Platinum", price: "LKR 175,000", note: "Full wedding experience",
      features: ["Full-day coverage", "3-person team", "500+ edited photos", "Drone shots", "2 premium albums", "Highlight video"]
    }
  ]
};