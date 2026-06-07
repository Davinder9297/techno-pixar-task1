# TechnoPixar Invoice & Quotation Module

A professional, production-grade Invoice and Quotation management system built with React, Redux Toolkit, and TypeScript. This module is designed for scalability, performance, and a seamless user experience.

## 🚀 Features

- **Real-Time Calculations**: Subtotal, Tax, Discount, and Grand Total update instantly as you type.
- **Dynamic Line Items**: Add or remove invoice items with ease.
- **Professional Preview**: A clean, business-ready document layout with print support.
- **Status Management**: Track invoice statuses (Draft, Sent, Paid) with a quick-update interface.
- **Responsive Design**: Fully optimized for both desktop and mobile devices using Tailwind CSS.
- **Type Safety**: Built with TypeScript for robust code and better developer experience.
- **Optimized Performance**: Minimized re-renders using proper state structure and memoization patterns.

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge, uuid

## 📂 Project Structure

```text
src/
├── components/          # Reusable UI components (Atomic design)
│   └── ui/              # Base components (Button, Input, Badge, etc.)
├── features/            # Feature-based modules
│   └── invoices/        # Invoice module (Slice, Components, Form)
├── hooks/               # Custom React hooks (Redux typed hooks)
├── store/               # Redux store configuration
├── types/               # TypeScript interfaces and types
├── utils/               # Helper functions (Calculations, Styling)
└── App.tsx              # Main entry point
```

## 🏁 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-link>
   cd technopixar_task1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 💡 Implementation Details

- **Single State Pattern**: Used a single object for form state to avoid "state-per-field" complexity, ensuring consistent updates.
- **Scalable Calculations**: Calculation logic is decoupled from components into a dedicated utility file for easier testing and reuse.
- **Tailwind Best Practices**: Used `tailwind-merge` and `clsx` to handle dynamic classes cleanly.
- **Industry Folder Structure**: Organized by features to make the codebase easy to navigate and scale.

---
Built by Davinder for TechnoPixar Technical Assessment.
