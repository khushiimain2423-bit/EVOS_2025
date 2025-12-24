# 💊 MedExp – Smart Medicine Expiry Scanner

**MedExp** is a smart application designed to help people avoid consuming expired medicines by making expiry information **easy to access, understandable, and reliable**, even when medicine packaging is missing or damaged.

---

## 🚨 Problem

Many people unknowingly consume expired medicines because:

- Expiry dates are printed in very small text  
- Medicine strips are cut, removing barcodes and dates  
- Loose tablets have no packaging  
- Elderly users and people with poor eyesight struggle to read labels  

Consuming expired medicines can lead to **reduced effectiveness and serious health risks**.

---

## 💡 Solution

MedExp provides a **smart and user-friendly system** to check medicine expiry using:

- Barcode-based medicine identification  
- Manual medicine entry for loose tablets  
- Dynamic expiry estimation based on medicine shelf life  
- Clear color-coded warnings for quick understanding  

---

## ✨ Key Features

- 📦 **My Box** – View and manage all your medicines in one place  
- 🔍 **Scan Barcode** – Identify medicines via barcode *(simulated in MVP)*  
- ✍️ **Manual Entry** – Enter medicine name with:
  - Purchase Date **or**
  - Expiry Date  
- 🧠 **Smart Expiry Estimation** – Calculates expiry using medicine shelf life  
- 🟢🟡🔴 **Color-Coded Status**
  - 🟢 Safe  
  - 🟡 Near Expiry (within 90 days)  
  - 🔴 Expired  
- ⚠️ **Unknown Medicine Detection** – Flags invalid or unrecognized medicine names  
- ⚙️ **Settings Menu** – Profile, Reach Out, Help with subtle UI animations  

---

## 🧠 How Expiry Is Determined

MedExp supports **two input methods**:

### 1️⃣ Purchase Date
- The app fetches the **typical shelf life** of the medicine  
- Expiry is calculated as:
- Expiry Date = Purchase Date + Shelf Life

- ### 2️⃣ Expiry Date
- Uses the user-provided expiry date directly  
- Applies the same color-coded warning logic  

---

## 🧪 Edge Cases Handled

- Loose tablets without packaging  
- Cut strips with missing barcode  
- Medicines with different shelf lives  
- Invalid or random medicine names  

---

## 🤖 Google Technologies Used

- **Google Antigravity IDE** – Prompt-based AI development for rapid MVP creation  
- **Google Cloud Healthcare API** *(simulated in MVP)* – For validating medicines and fetching shelf life  
- **Google Cloud Platform** – Planned backend deployment  

---

## 🧠 Google AI Tools Integrated

- **Google Antigravity** – AI-driven frontend and logic generation  

---

## 🚧 MVP Disclaimer

This repository contains a **hackathon MVP**.

- Barcode scanning and Google Cloud Healthcare API calls are **simulated**
- The architecture is designed for **secure backend integration**
- No sensitive API keys are exposed in the frontend  

---

## 🚀 Future Enhancements

- Real-time barcode scanning using device camera  
- Full Google Cloud Healthcare API backend integration  
- OCR-based expiry date extraction  
- Voice alerts for visually impaired users  
- Expiry reminders and notifications  
- Mobile app deployment  

---

## 🏆 Hackathon Ready

MedExp is designed to be:

- ✅ Easy to demo  
- ✅ Scalable to a real-world product  
- ✅ Safe and transparent in medical usage  
- ✅ Built using Google AI and Cloud technologies  

---

## 👥 Team

Built with ❤️ during a hackathon using **Google Antigravity**.

---

### 📌 Tagline
**Scan. Check. Stay Safe.**
