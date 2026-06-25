export const clinic = {
  name: "Lifecare Diagnostic Centre",
  shortName: "Lifecare",
  url: "https://lifecarediagnostic.vercel.app",
  tagline: "Accurate reports. On time. Every single time.",
  phone: "+91 73488 60078",
  phoneRaw: "917348860078",
  whatsapp:
    "https://wa.me/917348860078?text=Hi%2C%20I%27d%20like%20to%20book%20a%20test%20at%20Lifecare%20Diagnostic%20Centre",
  rating: "5.0",
  reviews: 162,
  area: "JS Nagar, Nandini Layout",
  address: {
    line1: "4, 1st Floor, Saraswathipuram Main Rd, below Spin Salon",
    line2: "near JS Nagar, Javgal Siddeshwara Nagar, Nandini Layout",
    city: "Bengaluru",
    state: "Karnataka",
    zip: "560096",
    full: "4, 1st Floor, Saraswathipuram Main Rd, below Spin Salon, near JS Nagar, Javgal Siddeshwara Nagar (JS Nagar), Nandini Layout, Bengaluru, Karnataka 560096",
  },
  geo: { lat: 13.000033805636875, lng: 77.564 },
  hours: [
    { day: "Mon", value: "7:00 am – 9:30 pm" },
    { day: "Tue", value: "7:00 am – 9:30 pm" },
    { day: "Wed", value: "7:00 am – 9:30 pm" },
    { day: "Thu", value: "7:00 am – 9:30 pm" },
    { day: "Fri", value: "7:00 am – 9:30 pm" },
    { day: "Sat", value: "7:00 am – 9:30 pm" },
    { day: "Sun", value: "7:00 am – 4:00 pm" },
  ],
  payments: ["Debit cards", "NFC mobile payments"],
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124401.8881831225!2d77.437416828896!3d13.000033805636875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d1abb02cf83%3A0xac34e4c4c8252afa!2sLifecare%20Diagnostic%20Centre!5e0!3m2!1sen!2sin!4v1782275840979!5m2!1sen!2sin",
  mapsLink: "https://maps.google.com/?q=Lifecare+Diagnostic+Centre+Nandini+Layout+Bengaluru",
} as const;

export const reviewTags = [
  "clean lab",
  "timely reports",
  "minimal waiting",
  "accurate",
] as const;

export const services = [
  { name: "Digital X-Ray", line: "Low-dose imaging, read and reported the same day." },
  { name: "Ultrasound / Scanning", line: "Abdomen, pelvic and routine scans by trained hands." },
  { name: "Blood & Lab Tests", line: "Full pathology panel, samples handled clean." },
  { name: "Health Checkup Packages", line: "Complete body checkups, one clear report." },
  { name: "Pre-Employment / PLI", line: "Fitness and PLI checkups, fast turnaround." },
  { name: "ECG", line: "Resting heart trace, recorded and read on site." },
] as const;

export const whyUs = [
  { title: "Reports delivered on time", stat: "Same day", note: "Most lab reports ready within hours." },
  { title: "Clean, hygienic lab", stat: "5.0 ★", note: "Rated clean by every review." },
  { title: "Minimal waiting", stat: "No queues", note: "In, tested, out. We respect your time." },
  { title: "Clear guidance at every step", stat: "Step by step", note: "Staff walk you through the whole visit." },
] as const;

export const reviews = [
  {
    quote:
      "Scanning reports were highly accurate and delivered on time. The doctors explained everything clearly.",
    name: "Ramesh",
  },
  {
    quote:
      "Overall service is excellent. Clean and hygienic. Staff behaviour is very good.",
    name: "Priya",
  },
  {
    quote:
      "Well-organized and hassle-free. The staff guided us clearly through each step.",
    name: "Anand",
  },
] as const;
