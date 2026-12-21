// Dummy hub and branch details for the demo. Replace with your real addresses and phone numbers.
export type Place = { name: string; bn: string; division: string; address: string; phone: string };

// One divisional hub per division (name matches the division name)
export const HUB_DETAILS: ReadonlyArray<Place> = [
    { name: "Dhaka", bn: "ঢাকা", division: "Dhaka", address: "Plot 24, Tejgaon I/A, Dhaka 1208", phone: "01700-000101" },
    { name: "Chattogram", bn: "চট্টগ্রাম", division: "Chattogram", address: "Agrabad C/A, Chattogram 4100", phone: "01700-000102" },
    { name: "Rajshahi", bn: "রাজশাহী", division: "Rajshahi", address: "Bhadra Mor, Rajshahi 6000", phone: "01700-000103" },
    { name: "Khulna", bn: "খুলনা", division: "Khulna", address: "Sonadanga R/A, Khulna 9100", phone: "01700-000104" },
    { name: "Barishal", bn: "বরিশাল", division: "Barishal", address: "Sadar Road, Barishal 8200", phone: "01700-000105" },
    { name: "Sylhet", bn: "সিলেট", division: "Sylhet", address: "Zindabazar, Sylhet 3100", phone: "01700-000106" },
    { name: "Rangpur", bn: "রংপুর", division: "Rangpur", address: "Station Road, Rangpur 5400", phone: "01700-000107" },
    { name: "Mymensingh", bn: "ময়মনসিংহ", division: "Mymensingh", address: "Charpara, Mymensingh 2200", phone: "01700-000108" },
];

export const BRANCHES: ReadonlyArray<Place> = [
    { name: "Uttara", bn: "উত্তরা", division: "Dhaka", address: "Sector 7, Uttara, Dhaka 1230", phone: "01700-000201" },
    { name: "Mirpur", bn: "মিরপুর", division: "Dhaka", address: "Mirpur 10, Dhaka 1216", phone: "01700-000202" },
    { name: "Motijheel", bn: "মতিঝিল", division: "Dhaka", address: "Dilkusha C/A, Motijheel, Dhaka 1000", phone: "01700-000203" },
    { name: "Gazipur", bn: "গাজীপুর", division: "Dhaka", address: "Chowrasta, Gazipur 1700", phone: "01700-000204" },
    { name: "Narayanganj", bn: "নারায়ণগঞ্জ", division: "Dhaka", address: "Chashara, Narayanganj 1400", phone: "01700-000205" },
    { name: "GEC Circle", bn: "জিইসি মোড়", division: "Chattogram", address: "GEC Circle, Chattogram 4000", phone: "01700-000206" },
    { name: "Cox's Bazar", bn: "কক্সবাজার", division: "Chattogram", address: "Kalatoli Road, Cox's Bazar 4700", phone: "01700-000207" },
    { name: "Cumilla", bn: "কুমিল্লা", division: "Chattogram", address: "Tomsom Bridge, Cumilla 3500", phone: "01700-000208" },
    { name: "Bogura", bn: "বগুড়া", division: "Rajshahi", address: "Satmatha, Bogura 5800", phone: "01700-000209" },
    { name: "Pabna", bn: "পাবনা", division: "Rajshahi", address: "Abdul Hamid Road, Pabna 6600", phone: "01700-000210" },
    { name: "Jashore", bn: "যশোর", division: "Khulna", address: "Rail Road, Jashore 7400", phone: "01700-000211" },
    { name: "Kushtia", bn: "কুষ্টিয়া", division: "Khulna", address: "NS Road, Kushtia 7000", phone: "01700-000212" },
    { name: "Patuakhali", bn: "পটুয়াখালী", division: "Barishal", address: "Lebukhali Road, Patuakhali 8600", phone: "01700-000213" },
    { name: "Moulvibazar", bn: "মৌলভীবাজার", division: "Sylhet", address: "Court Road, Moulvibazar 3200", phone: "01700-000214" },
    { name: "Dinajpur", bn: "দিনাজপুর", division: "Rangpur", address: "Balubari, Dinajpur 5200", phone: "01700-000215" },
    { name: "Jamalpur", bn: "জামালপুর", division: "Mymensingh", address: "Station Road, Jamalpur 2000", phone: "01700-000216" },
];