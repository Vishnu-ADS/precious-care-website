import {
  Stethoscope,
  UsersRound,
  HandHeart,
  Home,
  ShieldCheck,
} from "lucide-react";

export const PHONE_DISPLAY = "(703) 425-2273";
export const PHONE_HREF = "tel:+17034252273";
export const EMAIL_ADDRESS = "preciouscare300@gmail.com";
export const CAREERS_APPLY_URL =
  "https://www.preciouscarehs.com/careers-application-form/";

export const SERVICES = [
  {
    path: "/private-duty-nursing",
    name: "Private Duty Nursing",
    icon: Stethoscope,
    summary:
      "Skilled nursing support, with your comfort and care needs in mind.",
    heading: "Skilled nursing care in the familiarity of home.",
    intro:
      "We provide individualized nursing support at home, shaped around your needs and your care plan.",
    items: [
      "Medication management",
      "Wound care and dressing changes",
      "Vital sign monitoring",
      "Help managing chronic illness",
      "Assistance with mobility and daily activities",
    ],
    note: "Our services include support under IDD and other medical waiver programs. We can talk with you about your care needs and applicable waiver options.",
  },
  {
    path: "/companion-care",
    name: "Companion Care",
    icon: UsersRound,
    summary: "Conversation, shared activities, and a friendly presence at home.",
    heading: "Good company and a little help with the day.",
    intro:
      "A conversation, a favorite hobby, or a shared meal can bring connection to the day. We offer companionship that fits your interests and routine.",
    items: [
      "Conversation and time spent together",
      "Hobbies and favorite activities",
      "Light household tasks",
      "Meal preparation and shared mealtimes",
      "Daily wellness checks",
    ],
    note: "We support social connection in the familiarity of home. Options may be available under IDD and other medical waivers; call us to discuss your situation.",
  },
  {
    path: "/personal-care",
    name: "Personal Care",
    icon: HandHeart,
    summary:
      "Respectful assistance with bathing, dressing, and everyday routines.",
    heading: "Respectful help with everyday routines.",
    intro:
      "We can help with personal routines while respecting your preferences, privacy, and independence. Your care plan guides the support we provide.",
    items: [
      "Bathing, grooming, dressing, and hygiene",
      "Mobility and transfer assistance",
      "Meal preparation",
      "Feeding assistance",
      "Medication reminders",
    ],
    note: "Ask us what medication support is appropriate for your care plan. Personal assistance does not replace skilled nursing when nursing care is needed.",
  },
  {
    path: "/housekeeping",
    name: "Housekeeping",
    icon: Home,
    summary:
      "A helping hand with light cleaning, laundry, and keeping home comfortable.",
    heading: "Help keeping home comfortable and manageable.",
    intro:
      "We help seniors with household tasks that can become difficult to keep up with. We work around your routines and the way you like your home.",
    items: [
      "Light cleaning and dusting",
      "Vacuuming and floor care",
      "Laundry and linen changes",
      "Kitchen and bathroom cleaning",
      "Organizing and decluttering",
    ],
    note: "Household support may be available through IDD and other waiver options. We can discuss which services may fit your needs.",
  },
  {
    path: "/medicaid-waiver-programs",
    name: "Medicaid Waiver Programs",
    icon: ShieldCheck,
    summary:
      "Guidance on waiver options and support for eligible individuals and families.",
    heading: "Explore Medicaid waiver support for care at home.",
    intro:
      "We help eligible seniors and individuals with disabilities explore Virginia-based Medicaid waiver options for support at home.",
    items: [
      "Personalized in-home care",
      "Respite support for families",
      "IDD and elderly waiver support",
      "Care coordination and planning",
    ],
    note: "Eligibility depends on state requirements. We can discuss available options, help you understand the process, and guide you through the next steps. Eligibility and coverage are not guaranteed.",
  },
];

export const OFFICES = [
  {
    name: "Fairfax",
    address: "4012 Williamsburg Court, Fairfax, VA 22032",
    phone: "(703) 425-2273",
    tel: "+17034252273",
    second: "(703) 425-3278",
    fax: "(703) 425-2275",
    email: "preciouscare300@gmail.com",
  },
  {
    name: "Fredericksburg",
    address: "225 Industrial Court #103, Fredericksburg, VA 22408",
    phone: "(540) 479-1994",
    tel: "+15404791994",
    fax: "(540) 479-1995",
    email: "info@preciouscareathomeservice.com",
  },
  {
    name: "Pennsylvania office",
    address: "520 Pusey Avenue, Collingdale, PA 19023",
    phone: "(610) 915-3277",
    tel: "+16109153277",
    fax: "(610) 915-3278",
    email: "preciouscare@vacoxmail.com",
  },
  {
    name: "Harrisburg address",
    address: "4601 Locust Lane, Suite 303, Harrisburg, PA 17109",
  },
];

export const FAQS = [
  {
    question: "What kinds of help can you provide at home?",
    answer:
      "We offer private duty nursing, companion care, personal care, housekeeping, and Medicaid waiver program support. We can talk through which kind of help fits your day, from skilled nursing to a meal or a morning routine.",
  },
  {
    question: "Can you help us understand Medicaid waiver eligibility?",
    answer:
      "Yes. We can help you understand Virginia Medicaid waiver options and the steps involved. Eligibility depends on state requirements and your individual situation. Call us to discuss your needs; coverage is not guaranteed.",
  },
  {
    question: "How is care tailored to each person?",
    answer:
      "We start by listening to your needs, preferences, and daily routines. We work with you and your family on a personalized care plan, with the goal of supporting comfort, dignity, and independence at home.",
  },
];
