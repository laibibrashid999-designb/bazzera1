import React from 'react';
import type { Feature, Testimonial, Product, LocalizedString } from './types';

export const PHONE_NUMBER = '+8801715961073';
export const DISPLAY_PHONE_NUMBER = '+880 171 596 1073';


// FIX: Updated icon component to accept all standard SVG props for better reusability and to fix type errors.
export const CoffeeBeanIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.383 6.623c.394-.131.78-.247 1.158-.348-1.54-.4-3.11-.643-4.69-.74C4.41.442.843 3.42 1.002 7.865c.143 3.99 3.297 7.203 7.29 7.128 2.835-.054 5.316-1.633 6.643-3.951.24-.42.45-.857.625-1.312-2.31.13-4.522-.79-6.177-2.007zM16.5 8c-.828 0-1.5.672-1.5 1.5s.672 1.5 1.5 1.5 1.5-.672 1.5-1.5S17.328 8 16.5 8z" />
    <path d="M21.998 8.865c-.159-4.444-3.727-7.422-8.169-7.327-.378.008-.75.034-1.116.076 2.31-.13 4.522.79 6.177 2.007-2.094 1.898-3.033 4.543-2.283 7.02.582 1.91 2.126 3.487 4.096 4.19.09-.59.093-1.196.002-1.805-.143-3.99-3.297-7.203-7.29-7.128-2.835-.054-5.316-1.633-6.643-3.951.994 2.81 3.514 4.951 6.643 5.005 3.993.075 7.147-3.138 7.29-7.128z" />
  </svg>
);

// FIX: Updated icon component to accept all standard SVG props for better reusability and to fix type errors.
export const ThermometerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 1.75a3.25 3.25 0 00-3.25 3.25v7.5c-1.38.8-2.25 2.25-2.25 3.75a4.5 4.5 0 004.5 4.5h2a4.5 4.5 0 004.5-4.5c0-1.5-.87-2.95-2.25-3.75v-7.5A3.25 3.25 0 0012 1.75zM12 17.75a1 1 0 01-1-1v-2h2v2a1 1 0 01-1 1zm1-5H11V5a1.25 1.25 0 012.5 0v7.75z" />
  </svg>
);

// FIX: Updated icon component to accept all standard SVG props for better reusability and to fix type errors.
export const GaugeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 16a6 6 0 100-12 6 6 0 000 12zm0-8a2 2 0 100 4 2 2 0 000-4z" />
    <path d="M12 4a8 8 0 100 16 8 8 0 000-16zM4 12a8 8 0 018-8v2a6 6 0 00-6 6H4z" />
    <path d="M15.536 8.464l-1.414-1.414A6.002 6.002 0 0012 6v2c.89 0 1.74.35 2.364.97l1.172-1.172z" />
  </svg>
);

// FIX: Updated icon component to accept all standard SVG props for better reusability and to fix type errors.
export const MapPinIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 005.16-4.212c1.558-2.226 2.457-4.881 2.457-7.784C21.25 6.16 16.98 2 12 2S2.75 6.16 2.75 11.25c0 2.903.9 5.558 2.457 7.784a16.975 16.975 0 005.16 4.212l.07.04a.76.76 0 00.723 0zM12 13.75a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" clipRule="evenodd" />
  </svg>
);

// FIX: Updated icon component to accept all standard SVG props for better reusability and to fix type errors.
export const ChevronLeftIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M7.72 12.53a.75.75 0 010-1.06l7.5-7.5a.75.75 0 111.06 1.06L9.31 12l6.97 6.97a.75.75 0 11-1.06 1.06l-7.5-7.5z" clipRule="evenodd" />
  </svg>
);

// FIX: Updated icon component to accept all standard SVG props for better reusability and to fix type errors.
export const ChevronRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 01-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 011.06-1.06l7.5 7.5z" clipRule="evenodd" />
  </svg>
);

export const FEATURES: Feature[] = [
  {
    icon: <ThermometerIcon className="h-10 w-10 mb-4 text-bezzera-red" />,
    title: { en: "Dual Boiler System", bn: "ডুয়াল বয়লার সিস্টেম" },
    description: { en: "Brew espresso and steam milk simultaneously with independent boilers for optimal temperature control and speed.", bn: "সর্বোত্তম তাপমাত্রা নিয়ন্ত্রণ এবং গতির জন্য স্বাধীন বয়লার দিয়ে একই সাথে এসপ্রেসো এবং স্টিম মিল্ক তৈরি করুন।" },
  },
  {
    icon: <GaugeIcon className="h-10 w-10 mb-4 text-bezzera-red" />,
    title: { en: "Pressure Profiling", bn: "প্রেশার প্রোফাইলিং" },
    description: { en: "Manually control the extraction pressure throughout the shot to unlock the nuanced flavors of your coffee beans.", bn: "আপনার কফি বিনের সূক্ষ্ম স্বাদ আনলক করতে শট জুড়ে নিষ্কাশন চাপ ম্যানুয়ালি নিয়ন্ত্রণ করুন।" },
  },
  {
    icon: <CoffeeBeanIcon className="h-10 w-10 mb-4 text-bezzera-red" />,
    title: { en: "Commercial-Grade Portafilter", bn: "বাণিজ্যিক-গ্রেড পোর্টাফিল্টার" },
    description: { en: "A heavy-duty 58mm portafilter ensures temperature stability and a rich, full-bodied extraction every single time.", bn: "একটি হেভি-ডিউটি ৫৮ মিমি পোর্টাফিল্টার প্রতিবার তাপমাত্রা স্থিতিশীলতা এবং একটি সমৃদ্ধ, সম্পূর্ণ নিষ্কাশন নিশ্চিত করে।" },
  },
];

export const GALLERY_IMAGES: string[] = [
  'https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527502/sample/VICTORIA%202G%20TOTAL%20WHITE%20%28Copy%29.webp',
  'https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527399/sample/MODA%201GR%20INOX%20POST.%20%28Copy%29.webp',
  'https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527481/sample/POSTERIORE%20ARCADIA%201GR%20NERA%20%28Copy%29.webp',
  'https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527518/sample/VICTORIA%203%20GR%20TOTAL%20RED%20BACK%20%28Copy%29.webp'
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: { en: "The Bezzera has completely transformed my morning routine. The quality of espresso is unparalleled. It's like having a professional barista in my kitchen.", bn: "বেজ্জেরা আমার সকালের রুটিন পুরোপুরি বদলে দিয়েছে। এসপ্রেসোর মান অতুলনীয়। এটা আমার রান্নাঘরে একজন পেশাদার বারিস্তা থাকার মতো।" },
    name: "Alex Johnson",
    title: { en: "Home Barista", bn: "হোম বারিস্তা" },
    avatarUrl: 'https://ui-avatars.com/api/?name=Alex+Johnson&background=E23D28&color=fff&size=128',
  },
  {
    quote: { en: "As a small café owner, I rely on Bezzera for consistency and durability. It handles our morning rush without breaking a sweat, and the shots are always perfect.", bn: "একজন ছোট ক্যাফের মালিক হিসেবে, আমি ধারাবাহিকতা এবং স্থায়িত্বের জন্য বেজ্জেরার উপর নির্ভর করি। এটি আমাদের সকালের ভিড় সামলায় এবং শটগুলি সবসময় নিখুঁত থাকে।" },
    name: "Maria Garcia",
    title: { en: "Café Owner", bn: "ক্যাফে মালিক" },
    avatarUrl: 'https://ui-avatars.com/api/?name=Maria+Garcia&background=E23D28&color=fff&size=128',
  },
  {
    quote: { en: "The design is simply stunning. It's the centerpiece of my kitchen. But more importantly, the coffee it produces is absolutely divine. Worth every penny.", bn: "ডিজাইনটা অসাধারণ। এটা আমার রান্নাঘরের কেন্দ্রবিন্দু। কিন্তু তার চেয়েও বড় কথা, এর তৈরি কফি একেবারে স্বর্গীয়। প্রতিটি পয়সা উসুল।" },
    name: "David Chen",
    title: { en: "Design Enthusiast", bn: "ডিজাইন উৎসাহী" },
    avatarUrl: 'https://ui-avatars.com/api/?name=David+Chen&background=E23D28&color=fff&size=128',
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: { en: 'Bezzera Victoria', bn: 'বেজ্জেরা ভিক্টোরিয়া' },
    description: { en: 'A professional multi-boiler machine with high-end finishes, available in multiple colors to match any decor.', bn: 'হাই-এন্ড ফিনিশ সহ একটি পেশাদার মাল্টি-বয়লার মেশিন, যেকোনো ডেকোরের সাথে মানানসই একাধিক রঙে উপলব্ধ।' },
    imageUrl: 'https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527524/sample/VICTORIA%20VERDE%203%20GR%20%28Copy%29.webp',
    price: 7200,
    ratingLabel: { en: 'Premium', bn: 'প্রিমিয়াম' },
    category: 'horeca',
    categoryLabel: { en: 'Ho.Re.Ca.', bn: 'হো.রে.কা.' },
    specs: {
      'Boiler Type': 'Multi-boiler',
      'Group Head': 'Bezzera Proprietary',
      'Water Source': 'Plumbable',
      'Power': '4500 W',
      'Dimensions (WxDxH)': '100cm x 60cm x 55cm',
    }
  },
  {
    id: 2,
    name: { en: 'Bezzera Arcadia', bn: 'বেজ্জেরা আর্কেডিয়া' },
    description: { en: 'The Arcadia model combines modern technology with classic design, featuring PID temperature control for perfect extraction.', bn: 'আর্কেডিয়া মডেলটি আধুনিক প্রযুক্তিকে ক্লাসিক ডিজাইনের সাথে একত্রিত করে, নিখুঁত নিষ্কাশনের জন্য পিআইডি তাপমাত্রা নিয়ন্ত্রণ বৈশিষ্ট্যযুক্ত।' },
    imageUrl: 'https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527358/sample/FRONTALE%20ARCADIA%201GR%20BIANCA%20%28Copy%29.webp',
    price: 4500,
    ratingLabel: { en: 'Semi-Pro', bn: 'সেমি-প্রো' },
    category: 'semi-pro',
    categoryLabel: { en: 'Semi-Professional', bn: 'আধা-পেশাদার' },
    specs: {
      'Boiler Type': 'Heat Exchanger with PID',
      'Group Head': 'E61',
      'Water Source': 'Plumbable / 4L Reservoir',
      'Power': '1500 W',
      'Dimensions (WxDxH)': '33cm x 45cm x 42cm',
    }
  },
  {
    id: 3,
    name: { en: 'Bezzera Moda', bn: 'বেজ্জেরা মোডা' },
    description: { en: 'Compact and stylish, the Moda is perfect for the home barista who demands quality without sacrificing counter space.', bn: 'কমপ্যাক্ট এবং স্টাইলিশ, মোডা সেই হোম বারিস্তার জন্য উপযুক্ত যারা কাউন্টার স্পেস নষ্ট না করে গুণমান চান।' },
    imageUrl: 'https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527430/sample/MODA%20PID%201%20GR%20BIANCA%20%28Copy%29.webp',
    price: 1950,
    ratingLabel: { en: 'Prosumer', bn: 'প্রোসিউমার' },
    category: 'home',
    categoryLabel: { en: 'Home Machine', bn: 'হোম মেশিন' },
    specs: {
      'Boiler Type': 'Heat Exchanger',
      'Group Head': 'Bezzera BZ Group',
      'Water Source': '3L Reservoir',
      'Power': '1350 W',
      'Dimensions (WxDxH)': '25cm x 42cm x 38cm',
    }
  },
  {
    id: 4,
    name: { en: 'Bezzera Otto', bn: 'বেজ্জেরা অটো' },
    description: { en: 'A robust and reliable machine with a vintage flair, the Otto is a workhorse designed for longevity and consistent performance.', bn: 'একটি ভিন্টেজ ফ্লেয়ার সহ একটি শক্তিশালী এবং নির্ভরযোগ্য মেশিন, অটো দীর্ঘস্থায়ীত্ব এবং ধারাবাহিক কর্মক্ষমতার জন্য ডিজাইন করা একটি ওয়ার্কহর্স।' },
    imageUrl: 'https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527458/sample/OTTO%20DE%20ROSSA%20PLASTICA%20FRONT%20%28Copy%29.webp',
    price: 1699,
    ratingLabel: { en: 'Prosumer', bn: 'প্রোসিউমার' },
    category: 'home',
    categoryLabel: { en: 'Home Machine', bn: 'হোম মেশিন' },
    specs: {
      'Boiler Type': 'Heat Exchanger',
      'Boiler Size': '1.5 L',
      'Group Head': 'E61',
      'Water Source': '2.8 L Reservoir',
      'Power': '1250 W',
      'Dimensions (WxDxH)': '27cm x 44cm x 40cm',
    }
  },
  {
    id: 5,
    name: { en: 'Bezzera M80 Grinder', bn: 'বেজ্জেরা M80 গ্রাইন্ডার' },
    description: { en: 'A professional on-demand grinder with 63mm flat burrs, ensuring a precise and consistent grind for the perfect espresso.', bn: '৬৩ মিমি ফ্ল্যাট বার সহ একটি পেশাদার অন-ডিমান্ড গ্রাইন্ডার, যা নিখুঁত এসপ্রেসোর জন্য একটি সুনির্দিষ্ট এবং ধারাবাহিক গ্রাইন্ড নিশ্চিত করে।' },
    imageUrl: 'https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527370/sample/M80%20A%20dull%20black%201200g%20plex%20%28Copy%29.webp',
    price: 899,
    ratingLabel: { en: 'Standard', bn: 'স্ট্যান্ডার্ড' },
    category: 'grinder',
    categoryLabel: { en: 'Coffee Grinder', bn: 'কফি গ্রাইন্ডার' },
    specs: {
      'Burr Type': 'Flat',
      'Burr Size': '63 mm',
      'Adjustment': 'Stepless',
      'Hopper Capacity': '1.2 kg',
      'Power': '300 W',
      'Dimensions (WxDxH)': '20cm x 35cm x 55cm',
    }
  },
  {
    id: 6,
    name: { en: 'Victoria Total Black', bn: 'ভিক্টোরিয়া টোটাল ব্ল্যাক' },
    description: { en: 'The elegance of the Victoria model in a stunning all-black finish. A statement piece for any high-end cafe.', bn: 'ভিক্টোরিয়া মডেলের কমনীয়তা একটি অত্যাশ্চর্য সম্পূর্ণ কালো ফিনিশে। যেকোনো হাই-এন্ড ক্যাফের জন্য একটি স্টেটমেন্ট পিস।' },
    imageUrl: 'https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527489/sample/VICTORIA%202%20GR%20TOTAL%20BLACK%20%28Copy%29.webp',
    price: 6800,
    ratingLabel: { en: 'Premium', bn: 'প্রিমিয়াম' },
    category: 'horeca',
    categoryLabel: { en: 'Ho.Re.Ca.', bn: 'হো.রে.কা.' },
    specs: {
        'Boiler Type': 'Multi-boiler',
        'Group Head': '2 x Bezzera Proprietary',
        'Water Source': 'Plumbable',
        'Power': '3500 W',
        'Dimensions (WxDxH)': '80cm x 60cm x 55cm',
    }
  },
  {
    id: 7,
    name: { en: 'Bezzera Moda INOX', bn: 'বেজ্জেরা মোডা INOX' },
    description: { en: 'The classic Moda design with a beautiful and durable stainless steel body. Timeless elegance for your kitchen.', bn: 'ক্লাসিক মোডা ডিজাইন একটি সুন্দর এবং টেকসই স্টেইনলেস স্টিল বডি সহ। আপনার রান্নাঘরের জন্য কালজয়ী কমনীয়তা।' },
    imageUrl: 'https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527407/sample/MODA%20DE%201%20GR%20INOX%20%28Copy%29.webp',
    price: 2100,
    ratingLabel: { en: 'Prosumer', bn: 'প্রোসিউমার' },
    category: 'home',
    categoryLabel: { en: 'Home Machine', bn: 'হোম মেশিন' },
    specs: {
        'Boiler Type': 'Heat Exchanger',
        'Group Head': 'Bezzera BZ Group',
        'Water Source': '3L Reservoir',
        'Power': '1350 W',
        'Dimensions (WxDxH)': '25cm x 42cm x 38cm',
    }
  },
  {
    id: 8,
    name: { en: 'Bezzera M80 Grinder (Red)', bn: 'বেজ্জেরা M80 গ্রাইন্ডার (লাল)' },
    description: { en: 'The high-performance M80 grinder in a vibrant red color. Add a pop of color to your coffee setup.', bn: 'উচ্চ-কর্মক্ষমতা সম্পন্ন M80 গ্রাইন্ডার একটি প্রাণবন্ত লাল রঙে। আপনার কফি সেটআপে রঙের ছোঁয়া যোগ করুন।' },
    imageUrl: 'https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527374/sample/M80%20A%20red%201200g%20plex%20%28Copy%29.webp',
    price: 899,
    ratingLabel: { en: 'Standard', bn: 'স্ট্যান্ডার্ড' },
    category: 'grinder',
    categoryLabel: { en: 'Coffee Grinder', bn: 'কফি গ্রাইন্ডার' },
    specs: {
        'Burr Type': 'Flat',
        'Burr Size': '63 mm',
        'Adjustment': 'Stepless',
        'Hopper Capacity': '1.2 kg',
        'Power': '300 W',
        'Dimensions (WxDxH)': '20cm x 35cm x 55cm',
    }
  },
];

export const PRODUCT_CATEGORIES: { [key: string]: LocalizedString } = {
  'all': { en: 'All Machines', bn: 'সব মেশিন' },
  'horeca': { en: 'Ho.Re.Ca.', bn: 'হো.রে.কা.' },
  'semi-pro': { en: 'Semi-Professional', bn: 'আধা-পেশাদার' },
  'home': { en: 'Home Machines', bn: 'হোম মেশিন' },
  'grinder': { en: 'Coffee Grinders', bn: 'কফি গ্রাইন্ডার' },
};