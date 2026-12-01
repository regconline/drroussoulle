/**
 * Health education articles. General information only — never a substitute
 * for a consultation. Add a post by appending to the array.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string; // ISO
  readingMinutes: number;
  featured?: boolean;
  body: Block[];
};

export const categories = ["Heart Health", "Chronic Conditions", "Prevention", "Practical Guides"] as const;
export type Category = (typeof categories)[number];

export const posts: Post[] = [
  {
    slug: "understanding-your-blood-pressure-reading",
    title: "Understanding your blood pressure reading",
    excerpt: "What the two numbers mean, why high blood pressure is often called a silent condition, and when to get checked.",
    category: "Heart Health",
    date: "2026-12-01",
    readingMinutes: 4,
    featured: true,
    body: [
      { type: "p", text: "A blood pressure reading is written as two numbers, for example 120/80. The first (systolic) number is the pressure in your arteries when your heart beats. The second (diastolic) number is the pressure between beats, when your heart is resting." },
      { type: "h2", text: "Why it matters" },
      { type: "p", text: "When blood pressure stays high over time, it places extra strain on the heart, blood vessels, kidneys and eyes. It is an important risk factor for heart attack and stroke. The difficulty is that most people with high blood pressure feel completely well, which is why it is often called a silent condition." },
      { type: "h2", text: "What the numbers generally mean" },
      { type: "ul", items: [
        "A reading below about 120/80 is generally considered normal for adults.",
        "Readings that are repeatedly 140/90 or higher may indicate high blood pressure (hypertension).",
        "Readings in between deserve attention and a conversation with your doctor.",
      ] },
      { type: "p", text: "A single high reading does not mean you have hypertension. Blood pressure changes through the day and can rise when you are anxious, in pain or have just been rushing. A diagnosis is made by a doctor using repeated measurements over time." },
      { type: "h2", text: "When to get checked" },
      { type: "p", text: "Adults should have their blood pressure checked regularly, even when they feel well. More frequent checks may be advised if you have a family history of high blood pressure, diabetes, kidney disease, or if a previous reading was raised." },
      { type: "note", text: "Seek urgent medical help if you have a very high reading together with symptoms such as chest pain, a severe headache, shortness of breath, confusion, weakness on one side of the body or changes in vision." },
    ],
  },
  {
    slug: "living-well-with-type-2-diabetes",
    title: "Living well with type 2 diabetes: the basics",
    excerpt: "Type 2 diabetes is a long-term condition, but with regular care many people live full, active lives. Here is where to start.",
    category: "Chronic Conditions",
    date: "2026-11-24",
    readingMinutes: 5,
    featured: true,
    body: [
      { type: "p", text: "Type 2 diabetes is a condition in which the body does not use insulin properly, so sugar (glucose) builds up in the blood. Over time, high blood sugar can affect the heart, kidneys, eyes, nerves and feet. The encouraging news is that steady, consistent care makes a real difference." },
      { type: "h2", text: "Common signs to look out for" },
      { type: "ul", items: [
        "Feeling unusually thirsty or passing urine more often",
        "Tiredness that does not improve with rest",
        "Blurred vision",
        "Cuts or infections that are slow to heal",
      ] },
      { type: "p", text: "Many people have no symptoms at all in the early stages, which is why testing matters, especially if diabetes runs in your family." },
      { type: "h2", text: "The building blocks of good care" },
      { type: "ul", items: [
        "Regular reviews with your doctor to monitor your sugar control and adjust treatment",
        "Taking medication exactly as prescribed, and asking questions if anything is unclear",
        "Balanced meals, regular physical activity and not smoking",
        "Checking your feet daily for cuts, blisters or colour changes",
        "Regular eye checks and kidney monitoring as advised",
      ] },
      { type: "h2", text: "Small steps add up" },
      { type: "p", text: "You do not need to change everything at once. Many people find it easier to make one manageable change at a time, such as a daily walk or swapping sugary drinks for water, and build from there with their doctor's guidance." },
      { type: "note", text: "Never stop or change diabetes medication without speaking to your doctor first." },
    ],
  },
  {
    slug: "why-a-routine-check-up-is-worth-it",
    title: "Why a routine check-up is worth it — even when you feel fine",
    excerpt: "Some of the most common health conditions develop quietly. A check-up is a simple way to stay one step ahead.",
    category: "Prevention",
    date: "2026-11-17",
    readingMinutes: 3,
    body: [
      { type: "p", text: "It is natural to see a doctor only when something feels wrong. But conditions such as high blood pressure, raised cholesterol and type 2 diabetes often develop without obvious symptoms. A routine check-up gives you the chance to find and address them early." },
      { type: "h2", text: "What a check-up can include" },
      { type: "ul", items: [
        "A conversation about your general health, lifestyle and family history",
        "Measurements such as blood pressure and weight",
        "Advice on screening tests that are appropriate for your age and risk",
        "Time to raise any concerns you have been putting off",
      ] },
      { type: "h2", text: "How often?" },
      { type: "p", text: "There is no single answer for everyone. How often you need a check-up depends on your age, existing conditions and family history. Your doctor can recommend a schedule that suits you." },
      { type: "p", text: "Think of a check-up as maintenance rather than repair: a small investment of time that helps you look after your health for the long term." },
    ],
  },
  {
    slug: "how-to-prepare-for-your-doctors-appointment",
    title: "How to prepare for your doctor's appointment",
    excerpt: "A little preparation helps you get the most from your consultation. A simple checklist to bring along.",
    category: "Practical Guides",
    date: "2026-11-10",
    readingMinutes: 3,
    body: [
      { type: "p", text: "Consultations can feel short, and it is easy to forget an important question once you are in the room. A few minutes of preparation helps you and your doctor make the most of the time together." },
      { type: "h2", text: "Before you arrive" },
      { type: "ul", items: [
        "Write down your symptoms: when they started, what makes them better or worse",
        "List all medicines you take, including over-the-counter remedies and supplements — or bring them with you",
        "Note any allergies",
        "Bring your ID and, if applicable, your medical aid card",
        "Write down the questions you want to ask, most important first",
      ] },
      { type: "h2", text: "During the consultation" },
      { type: "p", text: "Be open and specific — your doctor is there to help, not to judge. If something is unclear, ask for it to be explained again. It can help to repeat the plan back in your own words before you leave." },
      { type: "h2", text: "Afterwards" },
      { type: "p", text: "Follow the plan you agreed on, and contact the practice if your symptoms change or do not improve as expected." },
    ],
  },
  {
    slug: "staying-safe-in-the-durban-summer-heat",
    title: "Staying safe in the Durban summer heat",
    excerpt: "Hot, humid days can be hard on the body — especially for older adults, young children and people with chronic conditions.",
    category: "Prevention",
    date: "2026-11-03",
    readingMinutes: 3,
    body: [
      { type: "p", text: "Durban summers are hot and humid, and humidity makes it harder for the body to cool itself through sweating. Most people cope well with a few sensible precautions, but heat can be more serious for older adults, babies and young children, and people living with heart disease, diabetes or kidney conditions." },
      { type: "h2", text: "Simple ways to stay cool" },
      { type: "ul", items: [
        "Drink water regularly through the day, before you feel thirsty",
        "Limit strenuous activity during the hottest part of the day",
        "Wear light, loose clothing and a hat outdoors, and use sunscreen",
        "Keep living spaces ventilated and check on elderly neighbours and relatives",
        "Never leave children or pets in a parked car",
      ] },
      { type: "h2", text: "Know the warning signs" },
      { type: "p", text: "Heavy sweating, dizziness, headache, nausea, muscle cramps and weakness can be signs of heat exhaustion. Move to a cool place, loosen clothing, sip water and rest." },
      { type: "note", text: "If someone becomes confused, stops sweating, has a very high body temperature or collapses, this may be heatstroke — a medical emergency. Call 10177 or 112 from a mobile phone immediately." },
      { type: "p", text: "If you take medication for a chronic condition, ask your doctor whether it affects how your body handles heat or fluids." },
    ],
  },
  {
    slug: "when-to-see-a-gp-and-when-to-call-for-emergency-help",
    title: "When to see your GP — and when to call for emergency help",
    excerpt: "Knowing the difference can save time and, sometimes, lives. A practical guide for families.",
    category: "Practical Guides",
    date: "2026-10-27",
    readingMinutes: 4,
    body: [
      { type: "p", text: "Most everyday health concerns are best handled by your GP, who knows your history and can arrange further care if needed. Some symptoms, however, need emergency care straight away." },
      { type: "h2", text: "Book a GP appointment for" },
      { type: "ul", items: [
        "Coughs, colds, fevers or infections that are not improving",
        "New or ongoing pain, rashes or digestive problems",
        "Monitoring and medication for long-term conditions",
        "Routine check-ups and blood pressure screening",
        "Any symptom that is worrying you but is not an emergency",
      ] },
      { type: "h2", text: "Call for emergency help immediately for" },
      { type: "ul", items: [
        "Chest pain or pressure, especially spreading to the arm, jaw or back",
        "Signs of stroke: face drooping, arm weakness, slurred speech — act fast",
        "Severe difficulty breathing",
        "Heavy bleeding that will not stop",
        "Loss of consciousness, seizures or sudden confusion",
        "Severe allergic reactions with swelling of the face or throat",
      ] },
      { type: "note", text: "In an emergency, call 10177 for an ambulance or 112 from a mobile phone, or go to your nearest emergency unit. Do not wait for a GP appointment." },
      { type: "p", text: "If you are unsure, it is always better to seek help and be reassured than to wait." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });
}
