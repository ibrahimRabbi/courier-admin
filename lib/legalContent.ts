import { Lang } from "@/lib/translations";

 

export type Section = { title: string; paragraphs: string[]; items: string[] };
export type Doc = { title: string; updated: string; intro: string; sections: Section[] };

export const LEGAL_UI: Record<Lang, { toc: string; questions: string; questionsText: string; contact: string }> = {
  en: { toc: "On this page", questions: "Questions about this page?", questionsText: "Our team is happy to explain anything.", contact: "Contact us" },
  bn: { toc: "এই পেজে", questions: "এই পেজ নিয়ে প্রশ্ন আছে?", questionsText: "আমাদের টিম যেকোনো কিছু বুঝিয়ে দিতে প্রস্তুত।", contact: "যোগাযোগ করুন" },
};

export const LEGAL: Record<Lang, { terms: Doc; privacy: Doc }> = {
  en: {
    terms: {
      title: "Terms and conditions",
      updated: "Last updated: December 2026",
      intro: "These terms explain how you can use MyCourier services. Please read them before you book a parcel.",
      sections: [
        { title: "Using our service", paragraphs: ["By booking a parcel or using this website you agree to these terms. If you do not agree, please do not use the service.", "You must give correct names, phone numbers and addresses. We are not responsible for a failed delivery caused by wrong details."], items: [] },
        { title: "Accounts", paragraphs: ["You can track a parcel without an account. To book pickups you create an account with your phone number and email, verified by a code we send you.", "Keep your password private. You are responsible for everything that happens under your account."], items: [] },
        { title: "Booking and pickup", paragraphs: ["Pickup requests received before 4:00 PM are collected the same working day. Same-day delivery inside Dhaka needs the request before 11:00 AM."], items: ["Parcels must be packed and ready when the rider arrives.", "Our rider may scan and weigh the parcel at pickup.", "If the real weight or size differs from your booking, the price is updated."] },
        { title: "Prices and payment", paragraphs: ["The rate calculator shows an estimate. The final price is confirmed at booking and depends on destination, weight, size, remote area and service type.", "For cash on delivery parcels we collect payment from the receiver and pay you after deducting the delivery charge and a small handling fee."], items: [] },
        { title: "Items we cannot carry", paragraphs: ["We do not carry illegal or dangerous goods. This includes:"], items: ["Weapons, explosives, and flammable or hazardous materials", "Goods banned by the law of Bangladesh", "Cash and live animals", "Anything that could damage other parcels"] },
        { title: "Packaging", paragraphs: ["Pack every parcel securely. We are not responsible for damage caused by weak packaging, especially for glass, liquids and other fragile items."], items: [] },
        { title: "Delivery and tracking", paragraphs: ["Delivery times shown are estimates. Remote areas can take longer. We contact the receiver before each delivery attempt.", "Tracking updates are sent by SMS. A delivery is complete when the receiver accepts the parcel."], items: [] },
        { title: "Returns and cancellation", paragraphs: ["You can cancel a booking before pickup at no charge. If a receiver refuses a parcel or cannot be reached, we return it to you."], items: [] },
        { title: "Lost or damaged parcels", paragraphs: ["If a parcel is lost or damaged while with us, we investigate and compensate you up to the declared value, subject to the rules for fragile items. Claims must be made within seven days of the expected delivery date."], items: [] },
        { title: "Changes to these terms", paragraphs: ["We may update these terms from time to time. The date at the top shows the latest version. Using the service after a change means you accept it."], items: [] },
      ],
    },
    privacy: {
      title: "Privacy policy",
      updated: "Last updated: December 2026",
      intro: "This policy explains what personal information MyCourier collects, why we collect it, and how we protect it.",
      sections: [
        { title: "What we collect", paragraphs: ["When you book or track a parcel we may collect:"], items: ["Your name, phone number and email address", "Pickup and delivery addresses", "Parcel details such as weight, size and declared value", "Basic usage data, such as pages visited and device type"] },
        { title: "How we use it", paragraphs: ["We use your information to collect, deliver and track parcels, to send you updates, to handle payments and cash on delivery, and to improve our service."], items: [] },
        { title: "Who we share it with", paragraphs: ["We share only what is needed to complete your delivery, with our riders, hub and branch staff, and payment partners. We may share information with authorities when the law requires it. We do not sell your personal information."], items: [] },
        { title: "SMS and notifications", paragraphs: ["We send SMS messages about your parcel, such as pickup, transit and delivery updates, and codes to verify your phone number."], items: [] },
        { title: "Cookies and local storage", paragraphs: ["This website stores small bits of data in your browser, such as your language and light or dark theme choice. We do not use this to identify you personally."], items: [] },
        { title: "Keeping your data safe", paragraphs: ["We use secure connections, protected databases and limited staff access to keep your information safe. No system is perfectly secure, but we take this seriously."], items: [] },
        { title: "How long we keep data", paragraphs: ["We keep parcel and account records for as long as needed to provide the service and to meet legal and accounting needs. After that we delete or anonymise them."], items: [] },
        { title: "Your choices", paragraphs: ["You can ask us to show, correct or delete your personal information, or to stop sending you messages that are not about your parcels. Contact us and we will respond within a reasonable time."], items: [] },
      ],
    },
  },
  bn: {
    terms: {
      title: "শর্তাবলি",
      updated: "সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬",
      intro: "এই শর্তাবলিতে বলা আছে MyCourier-এর সেবা আপনি কীভাবে ব্যবহার করতে পারবেন। পার্সেল বুক করার আগে অনুগ্রহ করে পড়ে নিন।",
      sections: [
        { title: "আমাদের সেবা ব্যবহার", paragraphs: ["পার্সেল বুক করলে বা এই ওয়েবসাইট ব্যবহার করলে আপনি এই শর্তাবলিতে সম্মত হচ্ছেন। সম্মত না হলে অনুগ্রহ করে সেবা ব্যবহার করবেন না।", "নাম, ফোন নম্বর ও ঠিকানা সঠিক দিতে হবে। ভুল তথ্যের কারণে ডেলিভারি ব্যর্থ হলে তার দায় আমাদের নয়।"], items: [] },
        { title: "অ্যাকাউন্ট", paragraphs: ["অ্যাকাউন্ট ছাড়াই পার্সেল ট্র্যাক করা যায়। পিকআপ বুক করতে ফোন নম্বর ও ইমেইল দিয়ে অ্যাকাউন্ট খুলতে হবে, যা আমাদের পাঠানো কোড দিয়ে যাচাই হবে।", "পাসওয়ার্ড গোপন রাখুন। আপনার অ্যাকাউন্টে যা কিছু ঘটে তার দায়িত্ব আপনার।"], items: [] },
        { title: "বুকিং ও পিকআপ", paragraphs: ["বিকাল ৪টার আগে পাওয়া পিকআপ রিকোয়েস্ট একই কর্মদিবসে সংগ্রহ করা হয়। ঢাকার ভেতরে সেইম-ডে ডেলিভারির জন্য রিকোয়েস্ট সকাল ১১টার আগে দিতে হবে।"], items: ["রাইডার আসার সময় পার্সেল প্যাক করা ও প্রস্তুত থাকতে হবে।", "পিকআপের সময় রাইডার পার্সেল স্ক্যান ও ওজন করতে পারেন।", "প্রকৃত ওজন বা আকার বুকিংয়ের সঙ্গে না মিললে মূল্য হালনাগাদ হবে।"] },
        { title: "মূল্য ও পেমেন্ট", paragraphs: ["রেট ক্যালকুলেটর একটি আনুমানিক হিসাব দেখায়। চূড়ান্ত মূল্য বুকিংয়ের সময় নিশ্চিত হয় এবং গন্তব্য, ওজন, আকার, দুর্গম এলাকা ও সার্ভিসের ধরনের ওপর নির্ভর করে।", "ক্যাশ অন ডেলিভারি পার্সেলের ক্ষেত্রে আমরা প্রাপকের কাছ থেকে টাকা সংগ্রহ করি এবং ডেলিভারি চার্জ ও সামান্য হ্যান্ডলিং ফি কেটে আপনাকে পরিশোধ করি।"], items: [] },
        { title: "যেসব জিনিস আমরা বহন করি না", paragraphs: ["আমরা অবৈধ বা বিপজ্জনক পণ্য বহন করি না। এর মধ্যে আছে:"], items: ["অস্ত্র, বিস্ফোরক এবং দাহ্য বা ক্ষতিকর পদার্থ", "বাংলাদেশের আইনে নিষিদ্ধ পণ্য", "নগদ টাকা ও জীবন্ত প্রাণী", "অন্য পার্সেলের ক্ষতি করতে পারে এমন যেকোনো কিছু"] },
        { title: "প্যাকেজিং", paragraphs: ["প্রতিটি পার্সেল মজবুতভাবে প্যাক করুন। দুর্বল প্যাকেজিংয়ের কারণে ক্ষতি হলে, বিশেষ করে কাচ, তরল ও ভঙ্গুর জিনিসের ক্ষেত্রে, আমরা দায়ী নই।"], items: [] },
        { title: "ডেলিভারি ও ট্র্যাকিং", paragraphs: ["দেখানো ডেলিভারি সময় আনুমানিক। দুর্গম এলাকায় বেশি সময় লাগতে পারে। প্রতিটি ডেলিভারি চেষ্টার আগে আমরা প্রাপকের সঙ্গে যোগাযোগ করি।", "ট্র্যাকিং আপডেট এসএমএসে পাঠানো হয়। প্রাপক পার্সেল গ্রহণ করলে ডেলিভারি সম্পন্ন হয়।"], items: [] },
        { title: "রিটার্ন ও বাতিল", paragraphs: ["পিকআপের আগে কোনো চার্জ ছাড়াই বুকিং বাতিল করা যায়। প্রাপক পার্সেল নিতে না চাইলে বা যোগাযোগ করা না গেলে আমরা সেটি আপনার কাছে ফেরত পাঠাই।"], items: [] },
        { title: "হারানো বা ক্ষতিগ্রস্ত পার্সেল", paragraphs: ["আমাদের হেফাজতে থাকা অবস্থায় পার্সেল হারালে বা ক্ষতি হলে আমরা তদন্ত করি এবং ভঙ্গুর জিনিসের নিয়ম সাপেক্ষে ঘোষিত মূল্য পর্যন্ত ক্ষতিপূরণ দিই। প্রত্যাশিত ডেলিভারির তারিখ থেকে সাত দিনের মধ্যে দাবি জানাতে হবে।"], items: [] },
        { title: "শর্তাবলির পরিবর্তন", paragraphs: ["আমরা সময়ে সময়ে এই শর্তাবলি হালনাগাদ করতে পারি। উপরের তারিখে সর্বশেষ সংস্করণ বোঝা যায়। পরিবর্তনের পরও সেবা ব্যবহার করলে আপনি তা মেনে নিচ্ছেন বলে ধরা হবে।"], items: [] },
      ],
    },
    privacy: {
      title: "গোপনীয়তা নীতি",
      updated: "সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬",
      intro: "এই নীতিতে বলা আছে MyCourier কোন ব্যক্তিগত তথ্য সংগ্রহ করে, কেন করে এবং কীভাবে তা সুরক্ষিত রাখে।",
      sections: [
        { title: "আমরা কী সংগ্রহ করি", paragraphs: ["পার্সেল বুক বা ট্র্যাক করার সময় আমরা সংগ্রহ করতে পারি:"], items: ["আপনার নাম, ফোন নম্বর ও ইমেইল", "পিকআপ ও ডেলিভারির ঠিকানা", "ওজন, আকার ও ঘোষিত মূল্যের মতো পার্সেলের তথ্য", "কোন পেজ দেখেছেন ও কোন ডিভাইস ব্যবহার করছেন, এমন সাধারণ ব্যবহারের তথ্য"] },
        { title: "কীভাবে ব্যবহার করি", paragraphs: ["পার্সেল সংগ্রহ, ডেলিভারি ও ট্র্যাকিং, আপডেট পাঠানো, পেমেন্ট ও ক্যাশ অন ডেলিভারি সামলানো এবং আমাদের সেবা আরও ভালো করতে আপনার তথ্য ব্যবহার করি।"], items: [] },
        { title: "কার সঙ্গে শেয়ার করি", paragraphs: ["ডেলিভারি সম্পন্ন করতে যতটুকু দরকার, শুধু ততটুকু আমাদের রাইডার, হাব ও শাখার কর্মী এবং পেমেন্ট পার্টনারদের সঙ্গে শেয়ার করি। আইন চাইলে কর্তৃপক্ষের সঙ্গেও তথ্য শেয়ার করতে পারি। আমরা আপনার ব্যক্তিগত তথ্য বিক্রি করি না।"], items: [] },
        { title: "এসএমএস ও নোটিফিকেশন", paragraphs: ["পিকআপ, ট্রানজিট ও ডেলিভারির আপডেট এবং ফোন নম্বর যাচাইয়ের কোড আমরা এসএমএসে পাঠাই।"], items: [] },
        { title: "কুকি ও লোকাল স্টোরেজ", paragraphs: ["এই ওয়েবসাইট আপনার ব্রাউজারে ভাষা এবং লাইট বা ডার্ক থিমের পছন্দের মতো ছোট তথ্য সংরক্ষণ করে। এটি দিয়ে আমরা আপনাকে ব্যক্তিগতভাবে চিহ্নিত করি না।"], items: [] },
        { title: "তথ্য সুরক্ষা", paragraphs: ["আপনার তথ্য নিরাপদ রাখতে আমরা সুরক্ষিত সংযোগ, সুরক্ষিত ডেটাবেস এবং সীমিত কর্মীর প্রবেশাধিকার ব্যবহার করি। কোনো সিস্টেমই শতভাগ নিরাপদ নয়, তবে আমরা বিষয়টি গুরুত্বের সঙ্গে নিই।"], items: [] },
        { title: "কতদিন তথ্য রাখি", paragraphs: ["সেবা দিতে এবং আইনি ও হিসাবের প্রয়োজন মেটাতে যতদিন দরকার, ততদিন পার্সেল ও অ্যাকাউন্টের রেকর্ড রাখি। এরপর সেগুলো মুছে ফেলি বা পরিচয় সরিয়ে দিই।"], items: [] },
        { title: "আপনার পছন্দ", paragraphs: ["আপনি আপনার ব্যক্তিগত তথ্য দেখতে, সংশোধন করতে বা মুছে ফেলতে বলতে পারেন, অথবা পার্সেল সংক্রান্ত নয় এমন মেসেজ বন্ধ করতে বলতে পারেন। আমাদের সঙ্গে যোগাযোগ করুন, যুক্তিসংগত সময়ের মধ্যে সাড়া দেব।"], items: [] },
      ],
    },
  },
};