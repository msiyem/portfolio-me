# EmailJS সেটআপ গাইড

আপনার contact form থেকে Gmail এ message পাঠানোর জন্য EmailJS setup করুন:

## ধাপ ১: EmailJS Account তৈরি করুন

1. [EmailJS](https://www.emailjs.com/) এ যান
2. **Sign Up** করুন (বিনামূল্যে)
3. আপনার Gmail দিয়ে register করুন

## ধাপ ২: Email Service যোগ করুন

1. Dashboard এ **Add New Service** ক্লিক করুন
2. **Gmail** সিলেক্ট করুন
3. **Connect Account** করুন
4. আপনার Gmail দিয়ে authorize করুন
5. Service ID নোট করে রাখুন (যেমন: `service_xyz123`)

## ধাপ ৩: Email Template তৈরি করুন

1. **Email Templates** এ যান
2. **Create New Template** ক্লিক করুন
3. Template setup করুন:

```
Subject: New Portfolio Contact from {{user_name}}

From Name: {{user_name}}
From Email: {{user_email}}
To Email: msiyem978@gmail.com

Message:
Name: {{user_name}}
Email: {{user_email}}

Message:
{{message}}
```

4. Template ID নোট করে রাখুন (যেমন: `template_abc456`)

## ধাপ ৪: Public Key পান

1. **Account** settings এ যান
2. **General** tab এ **Public Key** কপি করুন (যেমন: `abcd1234efgh5678`)

## ধাপ ৫: Code এ যোগ করুন

`script.js` ফাইলে নিচের তিনটি জায়গায় আপনার keys দিন:

```javascript
emailjs.init({
  publicKey: "YOUR_PUBLIC_KEY", // ← এখানে আপনার Public Key দিন
});

emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
                 ↑                   ↑
              Service ID          Template ID
```

### উদাহরণ:

```javascript
emailjs.init({
  publicKey: "abcd1234efgh5678",
});

emailjs.sendForm("service_xyz123", "template_abc456", this);
```

## ধাপ ৬: Test করুন

1. Browser এ আপনার portfolio খুলুন
2. Contact form fill করুন
3. "Send Message" ক্লিক করুন
4. আপনার Gmail inbox চেক করুন

## সমস্যা হলে

- EmailJS dashboard এ **Logs** দেখুন
- Browser console (F12) চেক করুন
- নিশ্চিত করুন keys সঠিক আছে

## Free Plan সীমা

- মাসে **200টি** email বিনামূল্যে
- এর বেশি প্রয়োজন হলে paid plan নিতে হবে

---

সম্পন্ন! এখন আপনার portfolio contact form থেকে সরাসরি আপনার Gmail এ message যাবে। 🎉
