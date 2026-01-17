Blog Application

A high-performance, dark-themed blog application built with **React**, **TanStack Query**, and **Tailwind CSS**. This project features a dual-panel layout for seamless browsing and reading, mimicking modern documentation and dashboard interfaces.

## 🚀 Features

* **Dual-Panel Interface**: A scrollable left sidebar for blog listings and a expansive right panel for full article reading.
* **Server State Management**: Powered by TanStack Query for efficient data fetching, caching, and automatic revalidation.
* **Dynamic Loading**: Skeleton loaders and spinners provide visual feedback during data transitions.
* **Modern Styling**: Fully responsive UI built with Tailwind CSS v4 and shadcn/ui components.
* **CRUD Operations**: Full integration with a JSON-Server backend to fetch all blogs, view single posts, and create new articles.

## 🛠️ Tech Stack

* **Frontend**: React (Vite), TypeScript
* **Data Fetching**: TanStack Query (v5)
* **API Client**: Axios
* **Styling**: Tailwind CSS & shadcn/ui
* **Icons**: Lucide React
* **Backend**: JSON-Server (Mock REST API)

## 📋 Evaluation Criteria Satisfaction

This project was built to satisfy the following requirements:

* ✅ **TanStack Query**: Implemented `useQuery` for fetching lists and individual IDs, and `useMutation` for creating posts.
* ✅ **Tailwind CSS**: Used for the entire layout, including custom dark-mode colors and responsive split-screen flexbox.
* ✅ **shadcn/ui**: Integrated `Card`, `Dialog`, and `Skeleton` components for a polished look and feel.
* ✅ **Code Organization**: Logic is separated into custom hooks (`/hooks`) and a modular component structure.
* ✅ **Error Handling**: Implemented error states for failed fetches and loading indicators for a better UX.

## 🏃 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ca-monk-blog.git
cd ca-monk-blog

```

### 2. Install dependencies

```bash
npm install

```

### 3. Start the Mock Backend

This project uses `json-server` to simulate a REST API. Ensure this is running in its own terminal tab:

```bash
npx json-server --watch db.json --port 3000

```

### 4. Start the Frontend

```bash
npm run dev

```

The app will be available at `http://localhost:5173`.

## 📂 Project Structure

```text
src/
├── hooks/
│   └── useBlogs.ts    # Custom TanStack Query hooks (Get All, Get ID, Post)
├── components/
│   └── ui/            # shadcn/ui components
├── App.tsx            # Main layout and panel logic
├── main.tsx           # QueryClientProvider setup
└── index.css          # Tailwind 4 directives

```

## 📄 API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| **GET** | `/blogs` | Get all blog posts |
| **GET** | `/blogs/:id` | Get a specific blog by ID |
| **POST** | `/blogs` | Create a new blog post |

---

**Author**: Shreya Vaishya
**Year**: 2026
