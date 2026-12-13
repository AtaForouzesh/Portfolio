# ⚡ Ata Forouzesh — Developer Portfolio

A modern, cyber/neon-themed developer portfolio built with **Next.js (App Router)** and **Tailwind CSS**. It showcases my work across Front-End Engineering, 3D Web, and AI / Computer Vision, featuring **live GitHub repository syncing**, **on-demand cache revalidation**, and **real-time search & filtering**.

> 🔗 **Live Site:** [your-portfolio-url.netlify.app](https://your-portfolio-url.netlify.app)

![Portfolio Preview](./public/preview.png)

---

## ✨ Key Features

- **Live GitHub API Integration** — Automatically fetches public repositories directly from `@AtaForouzesh` using Next.js Server Components with ISR caching.
- **On-Demand Cache Revalidation** — Includes a **Refresh GitHub** button powered by Next.js Server Actions (`revalidatePath`) and `useTransition` to pull newly pushed repos without redeploying.
- **Smart Auto-Categorization** — Dynamically classifies repositories into **Web**, **AI**, or **Other** based on GitHub topics and primary programming languages.
- **Real-Time Search & Filtering** — Filter repositories by category or search instantaneously across titles, descriptions, and tech stacks.
- **Featured Projects Spotlight** — Interactive tabbed showcase (`Project Vision`, `Key Features`, `Architecture & Stack`) highlighting flagship projects including **Aquea**, **BookWorm**, and my **AI & OpenCV Vision Suite**.
- **Interactive Technical Arsenal** — Filterable skills matrix covering React, Next.js, Tailwind CSS, Three.js, Python, Machine Learning, and OpenCV.
- **Custom Cyber/Neon UI** — Dark-mode design system featuring custom matrix-green, cyber-yellow, and cyber-blue accents with smooth hover transitions and glow effects.

---

## 🛠️ Tech Stack

| Layer           | Technologies                                                     |
| :-------------- | :--------------------------------------------------------------- |
| **Framework**   | Next.js (App Router, Server & Client Components, Server Actions) |
| **UI Library**  | React, React Icons                                               |
| **Styling**     | Tailwind CSS (Custom Neon Theme & Animations)                    |
| **Data Source** | GitHub REST API                                                  |
| **Deployment**  | Netlify                                                          |

---

## 📂 Project Structure

```text
├── app/
│   ├── _lib/
│   │   ├── github.js            # GitHub REST API fetcher & category classifier
│   │   └── actions.js           # Server Action for on-demand cache revalidation
│   ├── components/
│   │   ├── AllProjects.jsx      # Server Component fetching GitHub repos
│   │   ├── AllProjectsClient.jsx# Client search, category filters & refresh trigger
│   │   ├── ProjectsList.jsx     # Responsive repository grid
│   │   ├── ProjectListItem.jsx  # Individual repository card
│   │   ├── FeaturedProjects.jsx # Tabbed flagship project showcase
│   │   └── Skills.jsx           # Filterable technical skills section
│   ├── UI/                      # Reusable UI primitives (FilterButton, ButtonLink, etc.)
│   ├── layout.jsx
│   └── page.jsx
├── public/                      # Static assets & screenshots
└── next.config.mjs
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone [https://github.com/AtaForouzesh/your-repo-name.git](https://github.com/AtaForouzesh/your-repo-name.git)
cd your-repo-name
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory and add a GitHub Personal Access Token (optional for light testing, recommended to avoid GitHub's 60 req/hr unauthenticated rate limit):

```env
GITHUB_TOKEN=your_github_personal_access_token
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

---

## 🌐 Deployment (Netlify)

1. Push your code to GitHub and import the repository into **Netlify**.
2. Netlify automatically detects Next.js and configures the build command (`npm run build`).
3. Add `GITHUB_TOKEN` under **Site configuration → Environment variables**.
4. Deploy — future pushes to your main branch will automatically trigger updates.

---

## 📬 Connect With Me

- **GitHub:** [@AtaForouzesh](https://github.com/AtaForouzesh)
- **Featured Project (Aquea):** [aquea.netlify.app](https://aquea.netlify.app/)
- **LinkedIn:** [Add your LinkedIn URL]
- **Email:** [Add your Email]
