// GlobalTest savollar bazasi: hozircha 6-sinf, o‘zbek tilida.
// correct — to‘g‘ri javobning indeksi (0, 1, 2 yoki 3).

const subjects = [
  { id: "math", name: "Matematika", icon: "➗" },
  { id: "informatics", name: "Informatika", icon: "💻" },
  { id: "biology", name: "Biologiya", icon: "🌱" },
  { id: "history", name: "Tarix", icon: "🏛️" },
  { id: "physics", name: "Fizika", icon: "⚛️" },
  { id: "chemistry", name: "Kimyo", icon: "🧪" },
  { id: "english", name: "Ingliz tili", icon: "🔤" },
  { id: "geography", name: "Geografiya", icon: "🌍" },
  { id: "literature", name: "Adabiyot", icon: "📚" }
];

const questionBank = {
  math: [
    { grade: 6, minAge: 11, maxAge: 13, question: "240 ning 1/4 qismi nechaga teng?", options: ["40", "50", "60", "80"], correct: 2 },
    { grade: 6, minAge: 11, maxAge: 13, question: "3/5 + 1/5 yig‘indisi qancha?", options: ["4/5", "3/10", "2/5", "1"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "12 × 8 nechaga teng?", options: ["86", "96", "108", "92"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Kvadratning bir tomoni 7 sm. Perimetri qancha?", options: ["14 sm", "21 sm", "28 sm", "49 sm"], correct: 2 },
    { grade: 6, minAge: 11, maxAge: 13, question: "200 ning 25 foizi qancha?", options: ["25", "40", "50", "75"], correct: 2 }
  ],
  informatics: [
    { grade: 6, minAge: 11, maxAge: 13, question: "Kompyuterning asosiy hisoblash qurilmasi qaysi?", options: ["Monitor", "Protsessor", "Klaviatura", "Sichqoncha"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "HTML nima uchun ishlatiladi?", options: ["Veb-sahifa tuzilishini yaratish", "Rasm chizish", "Video montaj qilish", "Musiqa tinglash"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Kompyuterda ma’lumotni saqlash qurilmasi qaysi?", options: ["Monitor", "SSD", "Klaviatura", "Printer"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "JavaScript asosan nima uchun ishlatiladi?", options: ["Veb-sahifaga interaktivlik qo‘shish", "Kompyuterni o‘chirish", "Faqat matn chop etish", "Elektr ishlab chiqarish"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "CSS nima vazifani bajaradi?", options: ["Ma’lumotlar bazasini yaratadi", "Veb-sahifani bezatadi", "Internetni ulaydi", "Fayllarni o‘chiradi"], correct: 1 }
  ],
  biology: [
    { grade: 6, minAge: 11, maxAge: 13, question: "O‘simliklar oziq moddasini asosan qaysi jarayonda hosil qiladi?", options: ["Nafas olish", "Fotosintez", "Bug‘lanish", "Hazm qilish"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Inson nafas olganda qaysi gazni qabul qiladi?", options: ["Azot", "Karbonat angidrid", "Kislorod", "Vodorod"], correct: 2 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Inson tanasida qonni qaysi a’zo harakatlantiradi?", options: ["O‘pka", "Yurak", "Oshqozon", "Jigar"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "O‘simlikning suvni tuproqdan oladigan qismi qaysi?", options: ["Gul", "Barg", "Ildiz", "Meva"], correct: 2 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Inson skeletining asosiy vazifalaridan biri nima?", options: ["Tanaga tayanch bo‘lish", "Ovqat hazm qilish", "Faqat qon ishlab chiqarish", "Nafas chiqarish"], correct: 0 }
  ],
  history: [
    { grade: 6, minAge: 11, maxAge: 13, question: "Tarix fani nimani o‘rganadi?", options: ["Faqat kelajakni", "O‘tmishdagi voqealarni", "Faqat hayvonlarni", "Sayyoralarni"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Qadimgi Misr qaysi daryo bo‘yida rivojlangan?", options: ["Nil", "Amudaryo", "Sirdaryo", "Volga"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Arxeologlar asosan nimani o‘rganadilar?", options: ["Ob-havoni", "Qadimgi moddiy yodgorliklarni", "Yulduzlarni", "Dengiz oqimlarini"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Buyuk Ipak yo‘li qanday yo‘l bo‘lgan?", options: ["Savdo yo‘li", "Faqat harbiy yo‘l", "Faqat dengiz yo‘li", "Sport yo‘li"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Tarixiy manba nima?", options: ["O‘tmish haqida ma’lumot beruvchi dalil", "Faqat ertak", "Faqat xarita", "Kelajak rejasi"], correct: 0 }
  ],
  physics: [
    { grade: 6, minAge: 11, maxAge: 13, question: "Uzunlikning asosiy SI birligi qaysi?", options: ["Kilogramm", "Metr", "Sekund", "Litr"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Haroratni o‘lchaydigan asbob nima?", options: ["Termometr", "Tarozi", "Soat", "Chizg‘ich"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Kuchning SI birligi nima?", options: ["Metr", "Nyuton", "Kilogramm", "Sekund"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Yorug‘lik manbai qaysi?", options: ["Tosh", "Quyosh", "Kitob", "Stol"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Suv odatdagi atmosfera bosimida necha °C da muzlaydi?", options: ["0 °C", "10 °C", "50 °C", "100 °C"], correct: 0 }
  ],
  chemistry: [
    { grade: 6, minAge: 11, maxAge: 13, question: "Suvning kimyoviy formulasi qaysi?", options: ["CO₂", "O₂", "H₂O", "NaCl"], correct: 2 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Havoda eng ko‘p uchraydigan gaz qaysi?", options: ["Kislorod", "Azot", "Karbonat angidrid", "Vodorod"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Osh tuzining formulasi qaysi?", options: ["NaCl", "H₂O", "CO₂", "O₂"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Moddaning qattiq holatiga misol qaysi?", options: ["Bug‘", "Havo", "Muz", "Suv"], correct: 2 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Kislorodning kimyoviy belgisi qaysi?", options: ["K", "O", "H", "N"], correct: 1 }
  ],
  english: [
    { grade: 6, minAge: 11, maxAge: 13, question: "'Apple' so‘zining tarjimasi qaysi?", options: ["Olma", "Nok", "Uzum", "Anor"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Choose the correct form: She ___ a student.", options: ["am", "are", "is", "be"], correct: 2 },
    { grade: 6, minAge: 11, maxAge: 13, question: "'Book' so‘zining ko‘plik shakli qaysi?", options: ["Bookes", "Books", "Bookies", "Book"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "'Good morning' nimani anglatadi?", options: ["Xayrli tong", "Xayrli tun", "Xayr", "Rahmat"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "What is the opposite of 'big'?", options: ["Tall", "Small", "Long", "Fast"], correct: 1 }
  ],
  geography: [
    { grade: 6, minAge: 11, maxAge: 13, question: "Yerning tabiiy yo‘ldoshi nima?", options: ["Quyosh", "Oy", "Mars", "Venera"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Dunyodagi eng katta okean qaysi?", options: ["Atlantika okeani", "Hind okeani", "Tinch okeani", "Shimoliy Muz okeani"], correct: 2 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Yer yuzasining katta qismini nima egallaydi?", options: ["Suv", "O‘rmon", "Cho‘l", "Tog‘"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "O‘zbekiston qaysi qit’ada joylashgan?", options: ["Afrika", "Osiyo", "Yevropa", "Avstraliya"], correct: 1 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Xaritada shimol odatda qaysi tomonda ko‘rsatiladi?", options: ["Pastda", "Chapda", "Yuqorida", "O‘ngda"], correct: 2 }
  ],
  literature: [
    { grade: 6, minAge: 11, maxAge: 13, question: "She’r yozadigan ijodkor kim?", options: ["Shoir", "Rassom", "Me’mor", "Muhandis"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Ertak qanday asar turi?", options: ["Badiiy asar", "Matematik formula", "Ilmiy tajriba", "Xarita"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Maqol odatda nimani ifodalaydi?", options: ["Hayotiy hikmatni", "Faqat raqamlarni", "Kimyoviy formulani", "Ob-havo xaritasini"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Asardagi voqealarda qatnashuvchi shaxs kim?", options: ["Qahramon", "Muqova", "Sarlavha", "Sahifa"], correct: 0 },
    { grade: 6, minAge: 11, maxAge: 13, question: "Kitobning nomi odatda qayerda yoziladi?", options: ["Muqovasida", "Hoshiyasida", "Sahifa raqamida", "Rasm ostida"], correct: 0 }
  ]
};
