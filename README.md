# EzraAI — The AI-Powered CV & Resume Builder

**EzraAI** is your personal **AI career assistant** that crafts professional, tailored, and job-specific **CVs and resumes** in seconds.
Whether you’re applying for your first job, switching careers, or targeting a dream position, EzraAI uses intelligent reasoning and contextual understanding to design a CV that **fits the exact job description** — not just a generic template.

---

## 🚀 Why EzraAI?

Traditional CV builders only give you templates.
EzraAI goes beyond that — it **understands** what the job requires and **aligns your experience and skills** with the employer’s expectations.

✅ Generates CVs perfectly tailored to any job posting.
✅ Highlights relevant achievements automatically.
✅ Suggests the best structure and tone for your field.
✅ Uses clean, professional, and ATS-friendly layouts.
✅ Offers instant editing, formatting, and download options (PDF/Docx).

## 💡 Key Features

| Feature                      | Description                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------------------- |
| **AI-Powered CV Generation** | Input the job link or job description — EzraAI analyzes it and generates a tailored CV instantly.       |
| **Dynamic Page Rendering**   | Beautiful, editable pages that mimic A4 document previews with scaling and scroll control.              |
| **Smart Suggestions**        | Get real-time feedback on phrasing, grammar, and impact strength.                                       |
| **Custom Templates**         | Choose from professional, modern, or creative CV templates.                                             |
| **Chat Assistant**           | Built-in career AI chat (`<Chat />`) that guides you in improving your CV and preparing for interviews. |
| **One-Click Export**         | Download your CV in multiple formats — ready to share or print.                                         |

## 🧩 Tech Stack

**Frontend:**

* React + Tailwind CSS
* Framer Motion (animations)
* Shadcn/UI (beautiful UI components)

**AI Layer:**

* GPT-powered text understanding and generation (contextualized for career data)

**Backend (optional, if implemented):**

* Node.js / Express for job parsing, data storage, and generation endpoints

**Document Generation:**

* React-PDF or custom HTML-to-PDF rendering

-

## 🧱 Project Structure

```
EzraAI/
│
├── src/
│   ├── components/
│   │   ├── Nav.jsx
│   │   ├── Chat.jsx
│   │   └── PagePreview.jsx
│   │
│   ├── pages/
│   │   └── Home.jsx
│   │
│   ├── utils/
│   │   └── ai.js        # Handles AI prompts & CV generation logic
│   │
│   ├── styles/
│   │   └── globals.css
│   │
│   └── App.jsx
│
├── public/
│   └── assets/
│       └── logos, icons, fonts
│
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/codewithdripzy/ezra-ai.git
cd ezra-ai
```

### 2️⃣ Install dependencies

```bash
pnpm install
# or
yarn install
```

### 3️⃣ Run the development server

```bash
pnpm run dev
# or
yarn dev
```

### 4️⃣ Build for production

```bash
pnpm run build
```

---

## 🧠 How It Works

1. **Input a job title, link, or description.**
2. EzraAI parses the text to extract key requirements (skills, tone, focus areas).
3. The system then analyzes your background and intelligently matches your experience.
4. Finally, it builds a **custom-tailored CV** — formatted, written, and ready to apply.

> Example:
>
> ```
> Job Title: Frontend Engineer at Notion
> EzraAI → Generates a CV focusing on React, design systems, and performance optimization.
> ```

---

## 💬 Chat Assistant

EzraAI comes with an integrated chat system (`<Chat />`) that:

* Gives live advice while building your CV.
* Reviews your CV and suggests phrasing improvements.
* Provides interview prep questions tailored to your role.

---

## 🎨 Layout Overview

Your core layout might look like this:

```jsx
<div className="flex flex-col h-screen w-screen overflow-hidden">
  <Nav />
  <div className="flex flex-1 w-full bg-gray-200">
    <div className="flex-1 w-full overflow-y-auto flex justify-center py-8 bg-amber-100">
      <div className="flex flex-col items-center gap-6" style={{ transform: `scale(${pageScale})`, transformOrigin: 'top center' }}>
        {pages.map((page, index) => (
          <div key={index} className="bg-white w-[210mm] h-[297mm] shadow-lg border border-gray-300" />
        ))}
      </div>
    </div>
    <div className="w-[350px] h-full border-l border-gray-300 bg-white">
      <Chat />
    </div>
  </div>
</div>
```

---

## 🧭 Roadmap

* [ ] AI-based LinkedIn profile importer
* [ ] Multi-language CV generation
* [ ] Portfolio & cover letter builder
* [ ] Collaboration and team features (HR mode)
* [ ] Job recommendation integration

---

## 👨‍💻 Contributing

Contributions are welcome!
If you’d like to improve EzraAI or add features, follow these steps:

1. Fork the repo
2. Create a new branch (`feature/new-feature`)
3. Commit your changes
4. Push and submit a PR

---

## 🧾 License

This project is licensed under the **MIT License** — feel free to use and modify it.

<!-- --- -->

<!-- ## 🌍 Connect -->

<!-- **Website:** [https://ezraai.com](https://ezraai.com) (placeholder)
**Twitter/X:** [@EzraAIhq](https://x.com/EzraAIhq)
**Email:** [contact@ezraai.com](mailto:contact@ezraai.com) -->

> “Your experience deserves the best presentation — let EzraAI craft it perfectly.”
