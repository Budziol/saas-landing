import { Plan } from "./types";

export const footerMenuContent = [
  {
    category: "Support",
    links: [
      { headline: "Help center", href: "/help" },
      { headline: "Account information", href: "/account-info" },
      { headline: "About", href: "/about" },
      { headline: "Contact us", href: "/contact" },
    ],
  },
  {
    category: "Help and Solution",
    links: [
      { headline: "Talk to support", href: "/help" },
      { headline: "Support docs", href: "/account-info" },
      { headline: "System status", href: "/about" },
      { headline: "Covid response", href: "/contact" },
    ],
  },
  {
    category: "Product",
    links: [
      { headline: "Update", href: "/help" },
      { headline: "Security", href: "/account-info" },
      { headline: "Beta test", href: "/about" },
      { headline: "Pricing product", href: "/contact" },
    ],
  },
];

export const plans: Plan[] = [
  {
    id: 0,
    name: "Free",
    description: "Have a go and test your superpowers",
    monthly: 0,
    yearly: 0,
    benefits: [
      "2 Users",
      "2 Files",
      "Public Share & Comments",
      "Chat Support",
      "New income apps",
    ],
  },
  {
    id: 1,
    name: "Pro",
    description: "Experiment the power of infinite possibilities",
    monthly: 2,
    yearly: 8,
    benefits: [
      "4 Users",
      "All apps",
      "Unlimited editable exports",
      "Folders and collaboration ",
      "All incoming apps",
    ],
  },
  {
    id: 2,
    name: "Business",
    description: "Unveil new superpowers and join the Design Leaque",
    monthly: 4,
    yearly: 16,
    benefits: [
      "All the features of pro plan",
      "Account success Manager",
      "Single Sign-On (SSO)",
      "Co-conception pogram",
      "Collaboration-Soon",
    ],
  },
];

export const opinions = [
  {
    name: "_ Aria Zinanrio",
    text: "I am very helped by this E-wallet application , my days are very easy to use this application and its very helpful in my life , even I can pay a short time 😍",
    image: "person1.png",
  },
  {
    name: "_ Jhon Doe",
    text: "I am very helped by this E-wallet application , my days are very easy to use this application and its very helpful in my life , even I can pay a short time 😍",
    image: "person2.png",
  },
  {
    name: "_ Alan Dann",
    text: "I am very helped by this E-wallet application , my days are very easy to use this application and its very helpful in my life , even I can pay a short time 😍",
    image: "person3.png",
  },
  {
    name: "_ Steve Drew",
    text: "I am very helped by this E-wallet application , my days are very easy to use this application and its very helpful in my life , even I can pay a short time 😍",
    image: "person4.png",
  },
];
