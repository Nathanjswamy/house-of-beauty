<div align="center">
💇‍♀️ Nathan's House of Beauty

A modern booking-first website for a real salon business.

Built to replace phone-tag scheduling with a fast, mobile-friendly site clients actually enjoy using.

Live Site · Report a Bug · Request a Feature

</div>
📸 Preview
<img width="1903" height="902" alt="image" src="https://github.com/user-attachments/assets/d36ba995-6293-41d2-a24b-654d825621b0" />


✨ Why this exists

Most local salon sites are either a static Wix template or a Facebook page with a phone number in the bio. This project was built to give a real, independent business:

A professional web presence that doesn't look templated
Live appointment booking — no more back-and-forth DMs
A fast, mobile-first experience (most clients are booking from their phone)
🚀 Features
📅 Real-time booking via Cal.com integration — clients pick a slot and it's confirmed instantly
💅 Service catalog with pricing, so clients know what they're booking before they arrive
📱 Fully responsive — designed mobile-first, not adapted after the fact
⚡ Fast by default — built on Vite, so pages load instantly with no framework bloat
🎨 Custom-designed UI — not a template, built specifically for this brand
🔒 Secure backend via Supabase (Postgres + Row Level Security)

Trim or expand this list to match what's actually shipped — a README that oversells is worse than one that undersells.

🛠️ Tech Stack
Layer	Technology
Frontend	React + Vite
Styling	Tailwind CSS
Animation	Framer Motion
Backend / DB	Supabase (PostgreSQL)
Scheduling	Cal.com API
Linting	ESLint
🏁 Getting Started
Prerequisites
Node.js 18+
npm (or pnpm/yarn)
A free Supabase project
A free Cal.com account with an API key
Installation
bash
# Clone the repo
git clone https://github.com/Nathanjswamy/house-of-beauty.git
cd house-of-beauty

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

Open .env and fill in your own values:

bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_CALCOM_API_KEY=your_calcom_api_key


Run locally
bash
npm run dev

The app will be running at http://localhost:5173.

Build for production
bash
npm run build
📁 Project Structure
house-of-beauty/
├── generated-pitch/   # Pitch/marketing materials
├── public/            # Static assets
├── scripts/           # Build/utility scripts
├── src/                # Application source
│   ├── components/
│   ├── pages/
│   └── ...
├── .env.example
└── README.md

Update this tree to reflect what's actually inside src/ — a couple levels deep is usually enough.

🗺️ Roadmap
 Add client testimonials section
 Add photo gallery of past work
 SMS/email booking reminders
 Admin dashboard for managing bookings

This section does a lot of work — it shows the repo is alive and shows you think beyond "it works," which is exactly what stands out in a portfolio piece.

🤝 Contributing

This is currently a solo/portfolio project, but suggestions and issues are welcome — open an issue if you spot a bug or have an idea.

📄 License

This project is licensed under the MIT License — see the LICENSE file for details.

👤 Author

Nathan Swamy B.Sc. Computer Science (Honours), IFHE Hyderabad

GitHub: @Nathanjswamy
<div align="center"> <sub>Built with care for a real business — not just a portfolio filler project.</sub> </div>
