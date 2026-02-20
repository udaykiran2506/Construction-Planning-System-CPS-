# Construction Planning System 🏗️

An AI-powered construction project management platform that automates cost estimation, scheduling, and resource planning using **Groq AI (Llama 3.3)**.

## 🚀 Features

- **AI-Powered Cost Estimation** - Generate detailed construction cost estimates in Indian Rupees (₹)
- **Construction Schedules** - Automatically create project timelines with tasks and milestones
- **Resource Planning** - AI-generated resource allocation for equipment, personnel, and materials
- **Edit Functionality** - Modify AI-generated data with inline editing
- **Delete Management** - Remove projects or individual estimates/schedules/resources
- **IST Timezone** - All timestamps in Indian Standard Time

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database management
- **SQLite** - Local database
- **Groq AI** - Llama 3.3 70B for AI generation
- **Python 3.10+**

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

## 📦 Installation

### Prerequisites
- Python 3.10 or higher
- Node.js 16 or higher
- Git

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
```

3. Activate virtual environment:
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Create `.env` file with your Groq API key:
```
GROQ_API_KEY=your_groq_api_key_here
```

6. Run the backend:
```bash
uvicorn main:app --reload
```

Backend will be available at: `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

Frontend will be available at: `http://localhost:5174`

## 🎯 Quick Start (Windows)

Use the provided batch files:

```bash
# Start backend
.\run_backend.bat

# Start frontend
.\run_frontend.bat
```

## 📖 Usage

1. **Access the application** at `http://localhost:5174`
2. **Create a new project** with name, location, and description
3. **Generate AI estimates** for costs, schedules, and resources
4. **Edit or delete** any generated data as needed

## 🔑 Getting Groq API Key

1. Visit [GroqCloud](https://console.groq.com/)
2. Sign up for a free account
3. Generate an API key
4. Add it to your `.env` file

## 📁 Project Structure

```
Construction-Planning-System/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── models.py            # Database models
│   ├── schemas.py           # Pydantic schemas
│   ├── database.py          # Database configuration
│   ├── ai_service.py        # Groq AI integration
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.jsx          # Main app component
│   │   └── main.jsx         # Entry point
│   ├── package.json         # Node dependencies
│   └── vite.config.js       # Vite configuration
├── run_backend.bat          # Windows backend launcher
├── run_frontend.bat         # Windows frontend launcher
└── README.md
```

## 🌟 Key Features Explained

### AI Cost Estimation
- Uses Groq's Llama 3.3 70B model
- Generates estimates in Indian Rupees (₹)
- Includes 11 construction categories
- Detailed breakdown with materials, labor, and more

### Edit Functionality
- Inline JSON editing for all data types
- Save or cancel changes
- Real-time updates

### Delete Operations
- Cascade delete for projects (removes all related data)
- Individual delete for estimates, schedules, resources
- Confirmation dialogs for safety

## 🔒 Security Notes

- Never commit `.env` files
- Keep API keys secure
- Database file excluded from Git

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

**Uday Kiran**
- GitHub: [@udaykiran2506](https://github.com/udaykiran2506)

## 🙏 Acknowledgments

- Groq for providing fast AI inference
- FastAPI and React communities
- Tailwind CSS for beautiful styling
# Construction-Planning-System-CPS-
