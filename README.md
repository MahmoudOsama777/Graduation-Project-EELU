# Graduation Project – EELU University

## 1. Introduction

### 1.1. Specifications

- **Project Type:** University Graduation Project
- **University:** Egyptian E-Learning University (EELU)
- **Team Size:** 10 Students
- **Project Scope:** Full-Stack Web Development + Artificial Intelligence (AI)

### 1.2. Important Links

- Website: [Github Pages](https://mahmoudosama777.github.io/Graduation-Project-EELU)
- Github Video (1 Hour): [Video](https://www.youtube.com/watch?v=fDkR0TDR9dI)
- Github Video (6 Hours): [Video](https://www.youtube.com/watch?v=Q6G-J54vgKc)
- Figma (UI/UX) Link: [Figma](https://www.figma.com/design/Tqh8Ba0jjLEz4WmNgodvnm/Untitled?node-id=3-2)
- Tasks: [Task](https://studenteeluedu-my.sharepoint.com/personal/2302601_student_eelu_edu_eg/_layouts/15/guestaccess.aspx?share=IQAM0KTm6dFCRZUTkNjD3c0dAbfAcaSwKwtQuvV5dXnfXoo&e=A1942E)
- Database Query: [Queries](https://studenteeluedu-my.sharepoint.com/personal/2302601_student_eelu_edu_eg/_layouts/15/guestaccess.aspx?share=IQDl2S1DPQjJS7nSP9sFD8hCAelaxktwFT3htevjHHJMnLU&e=nYeFr3)

## 2. About the Project

This project is our main graduation project at **EELU University**, developed collaboratively by a team of 10 students, with a shared commitment to delivering a complete, practical, and high-quality solution.

The main goal is to build a **full-featured website** that combines modern frontend technologies, robust backend development, and AI-powered functionality to provide an effective and interactive user experience.

## 3. Team Members & Responsibilities

| #   | Team Member                             | Student ID | Tracks                 |
| --- | --------------------------------------- | ---------- | ---------------------- |
| 01  | **Mahmoud Osama Salah Taha** ⭐         | `2302601`  | **Frontend + Backend** |
| 02  | **Mohamed Adly Mohamed Ali**            | `2301000`  | **Frontend**           |
| 03  | **Ahmed Nasser Ahmed Abdel Hamid**      | `2302978`  | **Frontend**           |
| 04  | **Ali Osama Ali Meselhy**               | `2302942`  | **Frontend**           |
| 05  | **Mostafa Ibrahim Moawad El Shekh Ali** | `2302757`  | **Frontend**           |
| 06  | **Nourhan Mahmoud Ali Mahmoud**         | `2302986`  | **Frontend**           |
| 07  | **Hager Khaled Mohamed Mubarak** 💡     | `2301782`  | **Frontend**           |
| 08  | **George Rashad Fayez Mikhail**         | `2303065`  | **Frontend + UI/UX**   |
| 09  | **Gamal Maher Karten Abdelsayed**       | `2303007`  | **Backend**            |
| 10  | **Salma Ibrahim Hagag Mohamed**         | `2302827`  | **Frontend + UI/UX**   |

## Role Legend

- ⭐ **Team Leader:** Leads and coordinates the team.
- 💡 **Idea Proposal:** Proposed the project idea.
- 💻 **Frontend:** Develops the user interface and client-side functionality.
- 🗄️ **Backend:** Develops server-side logic and application functionality.
- 🎨 **UI/UX:** Designs the user interface and user experience.

## 4. Programming Languages & Tools

| Category                            | Technologies & Tools            |
| ----------------------------------- | ------------------------------- |
| **Frontend**                        | HTML, CSS, JavaScript, React.js |
| **Backend**                         | C#, ASP.NET Core Web API / MVC  |
| **Database**                        | Microsoft SQL Server (MSSQL)    |
| **UI/UX Design**                    | Figma                           |
| **Artificial Intelligence (AI)**    | Python                          |
| **Version Control & Collaboration** | Git, GitHub                     |

## 5. Project Idea: Student Housing Marketplace

### 5.1. Project Overview

The **Student Housing Marketplace** is a web platform that connects university students looking for accommodation with landlords offering student housing.

Students can browse housing details and room photos at any time, search, filter and sort listings, get AI-powered recommendations, ask an AI assistant about available housing and the website, book a place on a monthly basis, chat with landlords and report fake houses. Landlords publish listings, respond to booking requests and get AI-based fair rent suggestions. Administrators monitor platform statistics, act against fake houses and verify landlords. Prices are in EGP and distances in kilometers. Payments and refunds are simulated; no real money is transferred.

### 5.2. User Roles

| Role              | Responsibilities                                                                                                                                                                                                                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Student**       | Registers and manages a profile, searches listings, uses the AI recommendations and assistant, submits, pays for (simulated) and cancels bookings, chats with landlords, reports fake houses, views the basic details of residents in the same house, and rates housing, landlords and other students after a completed stay. |
| **Landlord**      | Registers and manages an account, creates and publishes listings, uses the AI price estimator, accepts, rejects or cancels bookings, chats with students and rates students after completed stays.                                                                                                                            |
| **Administrator** | Registered by the system, not through public registration. Views active listings, popular areas and average prices, removes fake houses, bans landlords after many reports, and adds verification information to landlords who have published many houses.                                                                    |

### 5.3. Core Features

### 1. Accounts & Login

- Students and landlords register through the website. Administrator accounts are created by the system with a full name, unique email, unique phone number and password.
- All users log in with their email or phone number and password, and can log out.
- Users can view and update only their own editable account and profile information.

### 2. Landlord Profile & Verification

- Landlords register with a full name, phone number, unique email and password. Profile pictures must be JPG or PNG.
- The public profile shows full name, picture, phone number, email, average rating, verification status and all of the landlord's listings.
- The administrator can add verification information to a landlord who has published many houses. Verified landlords get a **Verified** label on their public profile.
- A banned landlord cannot log in with the same account and must create a new one.

### 3. Housing Listings

- Landlords add listings with:
  - location;
  - monthly price, between 1,500 and 10,000 EGP;
  - number of rooms, from 1 to 5;
  - room capacity of 1, 2 or 3 students, the same for every room in the property;
  - internet speed, from 1 to 1,000 Mbps;
  - services and facilities;
  - at least one photo;
  - gender preference;
  - description;
  - floor, from 1 to 7, and elevator availability.
- **Student capacity** is calculated automatically as rooms × room capacity.
- **Availability** (Available or Unavailable) is controlled by the system from the remaining places. Landlords cannot set it by hand.
- Landlords cannot delete listings.

### 4. Student Profile

- Students register with a full name, unique university email (containing `.edu`), unique Egyptian phone number (starting with 010, 011, 012 or 015), date of birth (must be over 18), university, college, gender, governorate and password.
- Students also keep a profile picture, a monthly budget (up to 10,000 EGP), a preferred room type (Single, Double or Triple) and a maximum distance from the university.
- Students can see the current number of residents in a house and the basic details of the students living there: full name, college, university and governorate. This is not a public student directory.

### 5. Search, Filters & Sorting

- Students can search listings and filter by price, distance from the university, internet speed, room capacity and available places.
- Students can sort by lowest price, highest price, distance, internet speed, room capacity and available places.

### 6. AI Housing Recommendation

- The AI evaluates available listings against the student's account data and saved preferences (budget, distance and internet speed).
- It shows a **ranked list** ordered by suitability, with a natural-language explanation of **why** each listing matches.
- It never recommends Unavailable or fully occupied listings.

### 7. AI Housing Assistant

Students ask natural-language questions about housing and website FAQs, for example:

- "I'm an Engineering student with a 4,000 EGP budget and I need good internet near the university."
- "What is the closest housing to University X?"

For housing questions, the assistant answers using **only the data stored in the system** and returns details such as rent, location, facilities and distance to the university.

### 8. AI Price Estimator

- A machine learning model suggests a fair rent to landlords based on the property's location, size and features.
- Suggestions use the housing information stored in the system.

### 9. Booking & Simulated Payment

**Student requests (Pending) → Landlord accepts (Accepted) → 48-hour payment window → Simulated payment succeeds (Confirmed) → Rental period ends (Completed)**

- Bookings are monthly only, for 1 to 9 whole months, with a start date chosen by the student.
- The system checks availability and **reserves the place immediately** when a request is submitted. No one else can request a reserved or occupied place.
- A Pending request stays reserved until the landlord responds or the request is cancelled. There is no deadline for the landlord.
- Rejected, Expired (payment not completed within 48 hours) and Cancelled bookings release the place.
- A student can hold only one active booking (Pending, Accepted or Confirmed) at a time.
- Students and landlords can see the current booking status.
- Transactions are logged with a reference ID, amount, date and result.
- **Cancellation and refunds (simulated):** students and landlords can cancel a booking, including a Confirmed one.
  - Student cancels before the start date: full refund if already paid.
  - Student cancels after the stay has started: no refund.
  - Landlord cancels a paid booking: full refund to the student.

### 10. In-App Chat

- Students and landlords can talk inside the platform.
- Phone numbers do not have to be shared until a booking is confirmed.

### 11. Reports & Administration

- Students can report fake houses.
- The administrator can remove fake houses and ban landlords after many reports.
- The administrator can view active listings, popular areas and average prices.

### 12. Ratings & Reviews

- Ratings use 1 to 5 stars, with an optional comment, and can only be submitted after the stay is completed.
- Students rate the housing and the landlord, once each per stay.
- Landlords rate the student.
- Students rate the other students who shared their room.
- The average rating is calculated and shown for each listing.

### 13. Real-Time Notifications

- Landlords are notified of new booking requests.
- Students are notified when a request is accepted or rejected, and when a new listing matches their saved preferences.
- Notifications are delivered in real time to online users, with no page refresh needed.
- Each notification has a title, message and date. Users can mark one or all as read, delete a notification, and see their unread count. The main page shows the latest five, and the notifications page shows the full list.

### 5.4. Out of Scope

- Real online payments or an external payment gateway
- Electronic rental contracts
- AI-based student or roommate matching
- Check-in and check-out management
- Deletion of housing listings by landlords

## 6. Project Objectives

The project aims to:

- **Simplify Housing Search:** Help students find housing that fits their budget, distance and internet needs through search, filters, sorting and AI recommendations.
- **Improve Decision-Making:** Provide detailed listings, room photos, resident information, ratings, and AI explanations of why a listing fits.
- **Use AI Effectively:** Deliver explained recommendations, an assistant that answers from the system's own data, and fair rent suggestions for landlords.
- **Increase Trust:** Show a Verified label on verified landlords, let students report fake houses, allow the administrator to remove them and ban landlords, and support ratings for housing, landlords and students.
- **Streamline Bookings:** Manage the full booking lifecycle (Pending, Accepted, Confirmed, Completed, or Rejected, Expired, Cancelled) with automatic reservation, availability updates and simulated payments and refunds.
- **Protect Data and Privacy:** Hash passwords, protect personal data, keep phone numbers private until a booking is confirmed, and expose only the permitted resident information to other students.
- **Apply Technical Skills:** Gain practical experience in full-stack development, database design, real-time features and AI integration.
- **Strengthen Teamwork:** Encourage collaboration, shared responsibility and professional software development practices.
