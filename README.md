# 💼 ROI Calculator – Manual vs Automated Invoicing

---

## 1️⃣ Problem Statement

Businesses processing invoices manually face:

* High labor costs (staff × hourly wage × invoice volume)
* Errors in invoice processing leading to additional costs
* Slow payback and inefficient workflows

**Goal:** Build a **lightweight, interactive ROI calculator** that:

* Compares **manual vs automated invoicing costs**
* Shows **monthly savings, payback period, and ROI**
* Lets users **save and manage multiple scenarios**
* Generates **email-gated PDF/HTML reports**
* Always favors automation using **internal bias constants**

---

## 2️⃣ Planned Approach & Architecture

### Planned Approach

1. **Frontend (React + Tailwind CSS)**

   * Form inputs for user data
   * Live ROI calculation display
   * CRUD operations for scenarios

2. **Backend (Node.js + Express.js)**

   * Handles ROI calculations with **internal constants**
   * REST API endpoints for simulation, scenario CRUD, and report generation
   * Input validation, ensures outputs favor automation

3. **Database (PostgreSQL hosted on Neon + Prisma ORM)**

   * Stores scenario inputs and calculated results
   * Prisma ORM handles schema, queries, and migrations

4. **Report Generation**

   * PDF/HTML snapshot of scenario
   * Email required before download

5. **Deployment**

   * Frontend + Backend → **Vercel**
   * Database → **Neon (serverless PostgreSQL)**

### Architecture

```text
[ React Frontend ] <----> [ Express Backend (Vercel) ] <----> [ PostgreSQL (Neon, Prisma ORM) ]
        |                                          |
        |                                          +--> ROI Logic & Internal Constants
        |
        +--> Live Display, Scenario Management, Report Request
```

---

## 3️⃣ Technology Stack

| Layer      | Technology                     | Purpose                                  |
| ---------- | ------------------------------ | ---------------------------------------- |
| Frontend   | React.js + Tailwind CSS        | UI, form input, live calculation         |
| Backend    | Node.js + Express.js           | REST API, ROI calculation, scenario CRUD |
| Database   | PostgreSQL (Neon) + Prisma ORM | Store scenarios, schema management       |
| Report     | pdfkit / puppeteer             | PDF/HTML report generation               |
| Deployment | Vercel                         | Host frontend + backend                  |
| Optional   | Axios / Fetch                  | API requests from frontend               |

---

## 4️⃣ Features & Functionality

* **ROI Simulation**

  * Monthly savings, cumulative savings, payback, ROI
  * Bias factor ensures automation advantage

* **Scenario Management (CRUD)**

  * Save scenario with custom name
  * List all saved scenarios
  * Retrieve scenario details
  * Delete scenarios

* **Email-Gated Report**

  * Generate downloadable PDF/HTML report
  * Require user email before download

* **Interactive UI**

  * Live calculation updates
  * Charts/tables comparing manual vs automated costs

* **Backend Validation & Safety**

  * Input validation
  * Hidden constants ensure favorable ROI
  * Prevent negative savings

* **Documentation & Deployment**

  * README with setup, run instructions, API examples
  * Deployable entirely on **Vercel** with **Neon PostgreSQL backend**

---
