# Medipanel with AWS Integration

> A modern web application built with **Next.js** that integrates with AWS services.  
> Includes typed API responses and dynamic actions based on result types.

---

## Changelog

### v1.4 — 2026-05-02
- **Inventory — batch editing:** Edit batch from the batch detail page (dialog): batch number, expiry, stock date, wholesale/retail price, supplier search, full amount, and remaining quantity. Drug, brand, type, concentration, and batch status remain read-only there (status still via existing action buttons).
- **Inventory — data layer:** `getBatchData` returns extra ids for forms; `updateBatch` server action with validation and path revalidation; `BatchDetailPayload` type in definitions; completing a batch status change also revalidates all-drugs and available-stocks lists.
- **Prescriptions — oversubscribe stock:** Doctors can add inventory lines when prescribed quantity exceeds total available stock; shows a warning instead of blocking.
- **Dispensing — negative remaining:** Nurses still pick an existing AVAILABLE batch; if on-hand stock is below the prescribed quantity, an inline warning explains that completing the prescription may drive **remaining quantity negative** until inventory is corrected.
- **Dispensing UI:** Batch picker badges distinguish below-zero stock (red), shortfall vs prescribed line (violet), and usual low-stock tiers; fixed batch “mark completed” flow to restore selection on failure.
- **Batch edits & lists:** `updateBatch` and the edit dialog allow **negative** remaining quantity (still require `fullAmount >= remainingQuantity`); all-drugs “Remaining” column and batch detail page show negative stock clearly.

### v1.3 — 2026-03-24
- Removed the overengineered queue system (Queue and QueueEntry models) and all queue-related UI/actions.
- Added a unified "Pending Prescriptions" page accessible to both nurses and doctors. Nurses can issue medicines; doctors can view pending prescriptions.
- Removed Pusher real-time queue updates; switched to manual refresh for pending prescriptions.
- Applied Prisma migration to drop Queue and QueueEntry tables: `20260324170613_remove_queue_system`.
- Cleaned frontend and backend code: deleted `/queue` pages and components, removed "Add to Queue" flows, updated sidebar and TopBar.

---

## 📜 Project Overview

This project uses **Next.js (App Router)** with TypeScript for strongly typed API responses and structured error handling.  
It also integrates with AWS services 

![AWS Architecture](docs/aws-architecture.png)

---

## 📂 Project Structure

````

.
├── app/                  # Next.js App Router pages
├── components/           # Reusable UI components
├── lib/                  # Utility functions
├── types/                # TypeScript type definitions
├── public/               # Static assets
└── README.md             # Project documentation

````

---

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AWS**: (e.g., Amplify, RDS, Lambda — fill in specifics)
- **Version Control**: Git + GitHub

---

## 🧩 Type Definitions

We define two main result types for API responses:

```ts
export type MyError = {
    success: boolean;
    message: string;
};

export type MyConfirmation = {
    confirmationRequired: boolean;
    message: string;
};
````

---

## 🔄 Example Usage

```ts
import { MyError, MyConfirmation } from "@/types";

type APIResult = MyError | MyConfirmation;

function handleResult(result: APIResult) {
    if ("success" in result) {
        console.error("Error:", result.message);
    } else if ("confirmationRequired" in result) {
        console.log("Confirmation needed:", result.message);
    }
}
```

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run locally

```bash
npm run dev
```

### 4️⃣ Build for production

```bash
npm run build
npm run start
```

---

## 📌 Notes

* Replace the AWS architecture placeholder with your actual diagram.
* Add your `.env.local` file with AWS credentials and project secrets.

---