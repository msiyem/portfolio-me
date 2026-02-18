# পোর্টফোলিও সাইট - প্রেজেন্টেশন স্ক্রিপ্ট (বাংলা)

## ১. ভূমিকা (Introduction) - ৩০ সেকেন্ড

আস্সালামু আলাইকুম সবাইকে। আমার নাম [আপনার নাম]। আমি একজন সফটওয়্যার ইঞ্জিনিয়ারিং শিক্ষার্থী। আজ আমি আপনাদের সামনে আমার করা একটি ব্যক্তিগত পোর্টফোলিও ওয়েবসাইট উপস্থাপন করতে চাই। এই প্রকল্পে আমি HTML, CSS এবং JavaScript ব্যবহার করে একটি আধুনিক এবং সুন্দর পোর্টফোলিও তৈরি করেছি।

---

## ২. প্রকল্পের সারাংশ (Overview) - ১ মিনিট

আমার পোর্টফোলিও সাইটে কয়েকটি গুরুত্বপূর্ণ বৈশিষ্ট্য রয়েছে:

### প্রধান ফিচারসমূহ:

**ক) হোম সেকশন:**
- একটি আকর্ষণীয় হিরো সেকশন যা দর্শকদের প্রথমে স্বাগত জানায়
- আমার নাম, পেশা এবং একটি সংক্ষিপ্ত পরিচয়
- "আমাকে নিয়োগ দিন" বাটন যা ভিজিটরদের সাথে যোগাযোগের জন্য

**খ) এনিমেশন এফেক্টস:**
- একটি লিকুইড ব্লব এনিমেশন যা এসভিজি (SVG) দিয়ে তৈরি
- এটি মসৃণভাবে লুপ করে এবং একটি আধুনিক চেহারা দেয়

**গ) থিম টগল (Light/Dark Mode):**
- ব্যবহারকারীরা লাইট এবং ডার্ক মোডের মধ্যে সুইচ করতে পারে
- এটি ব্যবহারকারীর পছন্দ সংরক্ষণ করে এবং স্থানীয় স্টোরেজে সংরক্ষিত থাকে

**ঘ) বিভিন্ন সেকশন:**
- **About**: আমার পরিচয় এবং লক্ষ্য সম্পর্কে তথ্য
- **Projects**: আমার করা বিভিন্ন প্রজেক্টের প্রদর্শনী
- **Skills**: প্রযুক্তিগত দক্ষতা এবং প্রোগ্রামিং ভাষা
- **Contact**: যোগাযোগের তথ্য এবং সোশ্যাল মিডিয়া লিংক

**ঙ) স্ক্রল অ্যানিমেশন:**
- যখন ব্যবহারকারী পেজ স্ক্রল করে, বিভিন্ন উপাদান সুন্দরভাবে প্রদর্শিত হয়
- এটি ইউজার এক্সপেরিয়েন্সকে আরও আকর্ষণীয় করে তোলে

**জ) স্ক্রল-টু-টপ বাটন:**
- পেজের নিচে থাকা দর্শকদের দ্রুত উপরে ফিরে যেতে সাহায্য করে
- এটি ব্যবহারকারী-বান্ধব এবং কার্যকর

---

## ৩. শেখা ধারণা এবং প্রযুক্তি (HTML, CSS, JS Learning) - ১.৫ মিনিট

### HTML শেখা:

**সিমান্টিক HTML:**
আমি প্রপার সিমান্টিক HTML ট্যাগ ব্যবহার করেছি যেমন `<section>`, `<header>`, `<footer>`, `<nav>` ইত্যাদি। এটি শুধুমাত্র কোড পড়তে সহজ করে না, বরং এসইও (SEO) জন্যও ভালো।

```html
<section id="about" class="container reveal">
  <div class="section-head">
    <span class="pill">About</span>
    <h2>My Introduction</h2>
  </div>
</section>
```

**SVG এনিমেশন:**
আমি SVG ব্যবহার করে একটি আকৃতি (blob) তৈরি করেছি যা CSS এবং JavaScript এর মাধ্যমে এনিমেট হয়।

```html
<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
  <path fill="#12d4e0">
    <animate attributeName="d" dur="20000ms" repeatCount="indefinite" 
             values="M430.5,299Q421,348,386,386.5..."/>
  </path>
</svg>
```

### CSS শেখা:

**গ্রিড এবং ফ্লেক্সবক্স লেআউট:**
আমি CSS Grid এবং Flexbox ব্যবহার করে রেস্পন্সিভ লেআউট তৈরি করেছি যা সব ডিভাইসে সুন্দর দেখায়।

```css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}
```

**CSS কাস্টম প্রপার্টি (Variables):**
আমি CSS ভেরিয়েবল ব্যবহার করে রঙ, ফন্ট সাইজ এবং অন্যান্য মূল্য সংজ্ঞায়িত করেছি।

```css
:root {
  --primary-color: #12d4e0;
  --bg-color: #1a1a1a;
  --text-color: #ffffff;
}
```

**ট্রানজিশন এবং ট্রান্সফর্ম:**
আমি CSS transitions এবং transforms ব্যবহার করে মসৃণ অ্যানিমেশন তৈরি করেছি।

```css
button {
  transition: all 0.3s ease;
  transform: translateY(0);
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}
```

### JavaScript শেখা:

**ডম ম্যানিপুলেশন (DOM Manipulation):**
আমি JavaScript দিয়ে ডিওএম (DOM) পরিবর্তন করেছি এবং ডায়নামিক কন্টেন্ট যোগ করেছি।

```javascript
// থিম টগল
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', function() {
  document.body.classList.toggle('theme-dark');
  localStorage.setItem('theme', document.body.className);
});
```

**ইভেন্ট হ্যান্ডলিং:**
আমি বিভিন্ন ইভেন্ট শুনি এবং সেই অনুযায়ী কাজ করি।

```javascript
// স্ক্রল-টু-টপ বাটন
window.addEventListener('scroll', function() {
  if (window.scrollY > 300) {
    scrollTopBtn.style.display = 'block';
  } else {
    scrollTopBtn.style.display = 'none';
  }
});
```

**Intersection Observer API:**
আমি Intersection Observer ব্যবহার করে স্ক্রল অ্যানিমেশন তৈরি করেছি যা উপাদান স্ক্রিনে আসার সময় তাদের অ্যানিমেট করে।

```javascript
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, observerOptions);
```

---

## ৪. কোড গুণমান (Code Quality) - ৪৫ সেকেন্ড

### সেরা অনুশীলন (Best Practices):

**১. সঠিক ইনডেন্টেশন:**
আমি সমস্ত কোডে সামঞ্জস্যপূর্ণ ইনডেন্টেশন (২ স্পেস) ব্যবহার করেছি যা কোড পড়তে সহজ করে।

**২. বর্ণনামূলক ক্লাস এবং আইডি নাম:**
আমি সর্বদা অর্থপূর্ণ নাম ব্যবহার করি। উদাহরণস্বরূপ:
- `class="btn btn-primary"` - বোঝা যায় এটি একটি প্রাথমিক বাটন
- `id="scrollTopBtn"` - স্পষ্ট যে এটি স্ক্রল-টু-টপ বাটন

**৩. মন্তব্য (Comments):**
আমি গুরুত্বপূর্ণ অংশে মন্তব্য যোগ করেছি যাতে অন্যরা কোড বুঝতে পারে।

**৪. DRY নীতি (Don't Repeat Yourself):**
আমি পুনরাবৃত্তিমূলক কোড এড়িয়ে চলেছি এবং পুনঃব্যবহারযোগ্য কম্পোনেন্ট তৈরি করেছি।

### JavaScript এর কাজ করার প্রক্রিয়া:

**১. পার্সিং এবং কম্পিলেশন:**
যখন ব্রাউজার JavaScript কোড পায়, এটি প্রথমে কোডটি পার্স করে এবং কম্পাইল করে।

**২. এক্সিকিউশন কন্টেক্সট:**
JavaScript একটি "এক্সিকিউশন কন্টেক্সট" তৈরি করে যেখানে ভেরিয়েবল এবং ফাংশন সংরক্ষিত থাকে।

**৩. ইভেন্ট লুপ:**
ব্রাউজার ক্রমাগত আমার ইভেন্ট লিসেনারদের চেক করে। যখন একটি ইভেন্ট ঘটে (যেমন ক্লিক), JavaScript সেই ইভেন্টের জন্য সংজ্ঞায়িত কোড চালায়।

---

## ৫. JavaScript মূলনীতি (JS Fundamentals) - ১ মিনিট

### ভেরিয়েবল এবং ডেটা টাইপ:

```javascript
// বিভিন্ন ভেরিয়েবল টাইপ
const userName = "Ahmed";  // স্ট্রিং
let userAge = 20;          // সংখ্যা
let isStudent = true;      // বুলিয়ান
let skills = ['HTML', 'CSS', 'JavaScript']; // অ্যারে
```

### ফাংশন:

```javascript
// একটি সাধারণ ফাংশন
function greetUser(name) {
  return `হ্যালো ${name}, আমার পোর্টফোলিওতে স্বাগতম!`;
}

// তীর ফাংশন (Arrow Function)
const calculateTotal = (price, tax) => price + tax;
```

### ডম ম্যানিপুলেশন:

```javascript
// উপাদান খুঁজে পাওয়া
const button = document.querySelector('.btn-primary');
const sections = document.querySelectorAll('section');

// কন্টেন্ট পরিবর্তন করা
button.textContent = "নতুন টেক্সট";
button.innerHTML = "<span>নতুন HTML</span>";

// ক্লাস যোগ করা/সরানো
button.classList.add('active');
button.classList.remove('disabled');
button.classList.toggle('hidden');
```

### ইভেন্ট হ্যান্ডলিং:

```javascript
// ক্লিক ইভেন্ট
button.addEventListener('click', function() {
  console.log('বাটন ক্লিক করা হয়েছে');
  alert('ধন্যবাদ আমার সাথে যোগাযোগের জন্য!');
});

// স্ক্রল ইভেন্ট
window.addEventListener('scroll', function() {
  console.log('স্ক্রল করা হচ্ছে');
});

// ফর্ম সাবমিট
const form = document.querySelector('form');
form.addEventListener('submit', function(e) {
  e.preventDefault(); // ডিফল্ট আচরণ বন্ধ করা
  console.log('ফর্ম জমা দেওয়া হয়েছে');
});
```

### লোকাল স্টোরেজ:

```javascript
// ডেটা সংরক্ষণ করা
localStorage.setItem('theme', 'dark');
localStorage.setItem('userName', 'আহমেদ');

// ডেটা পুনরুদ্ধার করা
const savedTheme = localStorage.getItem('theme');
const savedName = localStorage.getItem('userName');

// ডেটা মুছে ফেলা
localStorage.removeItem('theme');
localStorage.clear(); // সব ডেটা মুছে ফেলা
```

---

## ৬. উপস্থাপনা শৈলী (Presentation Style) টিপস

**কথা বলার বিষয়বিষয়:**
- স্পষ্টভাবে এবং আত্মবিশ্বাসের সাথে কথা বলুন
- প্রতিটি বৈশিষ্ট্য ব্যাখ্যা করার সময় পেজ স্ক্রিন শেয়ার করুন
- কোড উদাহরণ দেখান এবং ব্যাখ্যা করুন
- আপনার ভয়েস স্পষ্ট এবং শোনা যায় তা নিশ্চিত করুন

**ভিজুয়াল উপাদান:**
- পোর্টফোলিও সাইটের লাইভ ডেমো দেখান
- বিভিন্ন সেকশন নেভিগেট করুন
- লাইট এবং ডার্ক মোড স্যুইচ করে দেখান
- স্ক্রল অ্যানিমেশন প্রদর্শন করুন
- ব্রাউজার ডেভেলপার টুলস খুলে কোড দেখান
- গুরুত্বপূর্ণ কোড স্নিপেট হাইলাইট করুন

---

## ৭. অতিরিক্ত টিপস বিভিন্ন বৈশিষ্ট্য সম্পর্কে

### থিম টগল বাস্তবায়ন:

```javascript
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', function() {
  // বর্তমান থিম পরিবর্তন করা
  const isDark = document.body.classList.toggle('dark-theme');
  
  // স্থানীয় স্টোরেজে সংরক্ষণ করা
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  
  // আইকন পরিবর্তন করা
  const icon = themeToggle.querySelector('i');
  icon.className = isDark ? 'bx bxs-sun' : 'bx bxs-moon';
});
```

### স্ক্রল-টু-টপ বাটন:

```javascript
const scrollTopBtn = document.getElementById('scrollTopBtn');

// স্ক্রল করার সময় দৃশ্যমানতা পরিবর্তন করা
window.addEventListener('scroll', function() {
  if (window.scrollY > 300) {
    scrollTopBtn.style.opacity = '1';
    scrollTopBtn.style.pointerEvents = 'auto';
  } else {
    scrollTopBtn.style.opacity = '0';
    scrollTopBtn.style.pointerEvents = 'none';
  }
});

// টপে যাওয়া
scrollTopBtn.addEventListener('click', function() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'  // মসৃণ স্ক্রল
  });
});
```

### অ্যানিমেশন ট্রিগার:

```javascript
const reveals = document.querySelectorAll('.reveal');

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      // একবার দেখা গেলে অবজার্ভ করা বন্ধ করা (ঐচ্ছিক)
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

reveals.forEach(element => {
  observer.observe(element);
});
```

---

## ৮. উপসংহার (Conclusion) - ২০ সেকেন্ড

এই প্রকল্পটি আমাকে HTML, CSS এবং JavaScript এর শক্তি বুঝতে এবং প্রোডাক্ট তৈরিতে প্রয়োগ করতে সাহায্য করেছে। আমি বিভিন্ন অ্যানিমেশন, লেআউট এবং ইন্টারঅ্যাক্টিভ ফিচার শিখেছি যা একটি আধুনিক ওয়েব অ্যাপ্লিকেশন তৈরিতে অপরিহার্য।

আমি আশা করি আমার পোর্টফোলিও আমার দক্ষতা এবং শেখার ক্ষমতা প্রদর্শন করে। ধন্যবাদ সবাইকে।

---

**মোট সময়: ৪-৫ মিনিট**

এই স্ক্রিপ্টটি অনুসরণ করে আপনার প্রেজেন্টেশন দিন এবং নিয়মিত স্ক্রিন শেয়ার করুন আপনার সাইট এবং কোড দেখাতে।
