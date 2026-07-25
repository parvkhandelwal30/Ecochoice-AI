# 🌱 EcoChoice AI

> AI-Powered Sustainability-Aware Product Recommendation System

EcoChoice AI is a full-stack machine learning application that recommends sustainable product alternatives using Natural Language Processing (NLP), semantic similarity, sustainability scores, customer ratings, and intelligent recommendation strategies.

The project combines **Machine Learning**, **FastAPI**, and **React** to provide users with personalized and sustainability-focused product recommendations through an intuitive web interface.

---

## 🚀 Live Demo

**Frontend:** https://ecochoice-ai.vercel.app

**Backend API:** https://ecochoice-ai-backend.onrender.com

**API Documentation (Swagger):**
https://ecochoice-ai-backend.onrender.com/docs

---

## 📖 Table of Contents

- Overview
- Features
- System Architecture
- Screenshots
- Technology Stack
- Dataset
- Machine Learning Pipeline
- Recommendation Engine
- Backend API
- Project Structure
- Installation
- Deployment
- Future Improvements
- Author

---

# 📌 Overview

Modern e-commerce platforms typically recommend products based only on similarity or popularity. However, these systems rarely consider sustainability while making recommendations.

EcoChoice AI addresses this problem by combining semantic similarity with sustainability intelligence to recommend products that are not only relevant but also environmentally responsible.

The recommendation engine evaluates products using a hybrid scoring mechanism that considers:

- Product Similarity
- Sustainability Score
- Customer Rating
- Price-based Recommendation Modes

This enables users to make smarter purchasing decisions while promoting sustainable consumption.

---

# ✨ Features

## 🤖 AI Recommendation Engine

- Content-Based Recommendation System
- Hybrid Recommendation Model
- TF-IDF Vectorization
- Cosine Similarity
- Sustainability-Aware Ranking

---

## 🔍 Smart Product Search

- Product Autocomplete
- Instant Search Suggestions
- Product Details

---

## 🌱 Multiple Recommendation Modes

- ⚖️ Balanced
- 🌱 Eco First
- 🎯 Similar Products
- 💰 Budget Friendly
- 💎 Premium Products

---

## 📊 Product Insights

Each recommendation displays:

- Sustainability Score
- AI Recommendation Score
- Product Rating
- Product Price
- Brand
- Product Category

---

## 🎨 Modern User Interface

- Responsive Design
- Dark Mode
- Product Comparison
- Interactive Recommendation Cards
- Loading Animations

---

## ⚡ REST API

- FastAPI Backend
- Swagger Documentation
- Modular Architecture
- JSON Responses

---
# 🏗️ System Architecture

EcoChoice AI follows a modular full-stack architecture consisting of a React frontend, FastAPI backend, and an AI-powered recommendation engine.

```mermaid
flowchart LR

A[👤 User]

A --> B[🌐 React Frontend]

B --> C[⚡ Axios API Requests]

C --> D[🚀 FastAPI Backend]

D --> E[🧠 Recommendation Engine]

E --> F[📦 Product Dataset]

E --> G[📊 TF-IDF Vectorizer]

E --> H[📈 Cosine Similarity]

E --> I[🌱 Sustainability Score]

E --> J[⭐ Product Rating]

G --> K[Hybrid AI Ranking]

H --> K

I --> K

J --> K

K --> D

D --> B

B --> A
```

---

# 🤖 Recommendation Engine Workflow

The recommendation engine uses Natural Language Processing (NLP) and a hybrid ranking algorithm to identify the most relevant and sustainable products.

```mermaid
flowchart TD

A[User Searches Product]

A --> B[Retrieve Product]

B --> C[Generate TF-IDF Features]

C --> D[Calculate Cosine Similarity]

D --> E[Retrieve Sustainability Score]

E --> F[Retrieve Product Rating]

F --> G[Apply Recommendation Mode]

G --> H[Calculate Hybrid Score]

H --> I[Sort Recommendations]

I --> J[Return Top 5 Products]
```

---

# ⚙️ Hybrid Recommendation Formula

The recommendation score is calculated using a weighted hybrid model.

```text
Final Score =
(0.60 × Similarity Score)
+
(0.30 × Sustainability Score)
+
(0.10 × Product Rating)
```

Where:

- **Similarity Score** is computed using TF-IDF and Cosine Similarity.
- **Sustainability Score** represents the environmental friendliness of the product.
- **Product Rating** represents customer satisfaction.

---

# 🌐 Application Workflow

```mermaid
sequenceDiagram

participant User

participant React

participant FastAPI

participant ML

participant Dataset

User->>React: Search Product

React->>FastAPI: GET /recommend

FastAPI->>Dataset: Fetch Product

FastAPI->>ML: Generate Recommendations

ML-->>FastAPI: Top Recommendations

FastAPI-->>React: JSON Response

React-->>User: Display Recommendation Cards
```

---

# 📁 Project Structure

```text
Ecochoice-AI
│
├── backend
│   ├── routes
│   ├── utils
│   ├── app.py
│   ├── loader.py
│   ├── recommender.py
│   ├── schemas.py
│   ├── config.py
│   ├── model.pkl
│   └── requirements.txt
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── pages
│   │   ├── styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── notebooks
│   ├── Data Exploration
│   ├── Sustainability Intelligence
│   ├── Hybrid Recommendation
│   └── Evaluation and Explainability
│
├── data
│
└── README.md
```
---

# 🧠 Machine Learning Pipeline

EcoChoice AI uses a Content-Based Recommendation System powered by Natural Language Processing (NLP). Instead of relying on user purchase history, the system analyzes product information to recommend similar and sustainable alternatives.

---

## 📊 Pipeline Overview

```mermaid
flowchart LR

A[Raw Product Dataset]
--> B[Data Cleaning]

B --> C[Feature Engineering]

C --> D[Combined Product Text]

D --> E[TF-IDF Vectorization]

E --> F[Cosine Similarity]

F --> G[Hybrid Recommendation Engine]

G --> H[Recommendation Modes]

H --> I[Top N Recommendations]
```

---

# 📂 Dataset

The recommendation engine is built using an e-commerce product dataset containing approximately **5,000 products**.

Each product contains attributes such as:

| Feature | Description |
|---------|-------------|
| Product Name | Name of the product |
| Brand | Product manufacturer |
| Category | Main product category |
| Description | Detailed product description |
| Price | Discounted selling price |
| Product Rating | Customer rating |
| Sustainability Score | Environmental friendliness score |
| Materials | Detected product materials |

---

# 🧹 Data Preprocessing

Before training the recommendation model, the dataset undergoes several preprocessing steps.

### ✔ Missing Value Handling

- Remove incomplete records
- Replace missing categorical values
- Handle missing prices and ratings

### ✔ Text Cleaning

The following preprocessing techniques are applied to product descriptions:

- Convert text to lowercase
- Remove punctuation
- Remove stop words
- Normalize whitespace
- Combine important textual features

Example:

```
Brand +
Category +
Description +
Detected Materials
↓

Combined Product Text
```

---

# 🔤 Feature Engineering

Multiple product attributes are merged into a single textual representation.

Example:

```
Nike

Running Shoes

Breathable mesh upper

Recycled Polyester
```

↓

```
Nike Running Shoes Breathable mesh upper Recycled Polyester
```

This combined representation improves semantic understanding during vectorization.

---

# 📈 TF-IDF Vectorization

The textual product representation is transformed into numerical vectors using **Term Frequency–Inverse Document Frequency (TF-IDF)**.

### Configuration

- Stop Words Removal
- Maximum Features = 5000
- Minimum Document Frequency = 2

Benefits:

- Captures important product keywords
- Reduces influence of common words
- Generates sparse feature vectors
- Improves semantic matching

---

# 📐 Cosine Similarity

After vectorization, product similarity is computed using **Cosine Similarity**.

Cosine Similarity measures the angle between two TF-IDF vectors.

A value closer to **1** indicates highly similar products.

A value closer to **0** indicates unrelated products.

This enables EcoChoice AI to recommend products with similar characteristics rather than relying solely on product categories.

---

# 🌱 Hybrid Recommendation Model

EcoChoice AI combines multiple factors instead of relying only on text similarity.

The final recommendation score considers:

- Semantic Similarity
- Sustainability Score
- Customer Rating
- Product Category
- Brand Similarity
- Material Similarity
- Price Similarity

This hybrid approach produces recommendations that balance relevance, sustainability, and product quality.

---

# 🎯 Recommendation Modes

Users can customize recommendations based on different priorities.

### ⚖️ Balanced Mode

Provides a balance between similarity, sustainability, and product quality.

---

### 🌱 Eco Mode

Prioritizes products with higher sustainability scores.

---

### 💰 Budget Mode

Focuses on affordable alternatives while maintaining relevance.

---

### 💎 Premium Mode

Prioritizes highly rated premium products.

---

# 📊 Recommendation Process

```mermaid
flowchart TD

A[User Selects Product]

A --> B[Locate Product]

B --> C[Extract Product Features]

C --> D[Compute Semantic Similarity]

D --> E[Evaluate Sustainability]

E --> F[Compare Price]

F --> G[Compare Brand]

G --> H[Compare Materials]

H --> I[Compute Final Hybrid Score]

I --> J[Rank Products]

J --> K[Return Top Recommendations]
```

---

# 🚀 Advantages of the Model

- Fast recommendation generation
- Explainable recommendation scores
- Sustainable product prioritization
- Multiple recommendation strategies
- Easily extendable to collaborative filtering
- Scalable REST API integration

---

# 🚀 Backend API

EcoChoice AI uses **FastAPI** to expose a RESTful API for product search, recommendation generation, and product information retrieval.

The backend is modular, lightweight, and designed for high performance.

---

## 🏗 Backend Architecture

```mermaid
flowchart LR

A[React Frontend]

A --> B[Axios Requests]

B --> C[FastAPI]

C --> D[API Routes]

D --> E[Recommendation Engine]

E --> F[Machine Learning Model]

F --> G[Product Dataset]

G --> F

F --> E

E --> D

D --> C

C --> A
```

---

# 📂 Backend Directory

```text
backend/
│
├── app.py                # FastAPI application
├── config.py             # Configuration
├── loader.py             # Loads trained ML model
├── recommender.py        # Recommendation logic
├── schemas.py            # Pydantic schemas
│
├── routes/
│   ├── products.py
│   └── recommend.py
│
├── utils/
│
├── model.pkl
├── requirements.txt
└── README.md
```

---

# 🌐 API Base URL

### Production

```
https://ecochoice-ai-backend.onrender.com
```

### Local Development

```
http://127.0.0.1:8000
```

---

# 📖 Interactive API Documentation

FastAPI automatically generates interactive API documentation using Swagger UI.

```
https://ecochoice-ai-backend.onrender.com/docs
```

Developers can:

- Explore all endpoints
- Execute API requests
- View JSON responses
- Inspect request parameters

without writing any client code.

---

# 📡 API Endpoints

## 1️⃣ Search Products

Returns matching products based on a search query.

### Endpoint

```
GET /search-products
```

### Query Parameters

| Parameter | Type | Description |
|------------|------|-------------|
| query | string | Product search text |

### Example Request

```http
GET /search-products?query=running shoes
```

### Example Response

```json
[
  {
    "id": 142,
    "name": "Nike Revolution 7",
    "brand": "Nike",
    "category": "Running Shoes"
  },
  {
    "id": 291,
    "name": "Adidas Run Falcon",
    "brand": "Adidas",
    "category": "Running Shoes"
  }
]
```

---

## 2️⃣ Get Product Details

Returns detailed information about a selected product.

### Endpoint

```
GET /product
```

### Query Parameters

| Parameter | Type |
|------------|------|
| id | integer |

### Example Request

```http
GET /product?id=142
```

### Example Response

```json
{
  "id": 142,
  "name": "Nike Revolution 7",
  "brand": "Nike",
  "price": 89.99,
  "rating": 4.6,
  "sustainability_score": 82
}
```

---

## 3️⃣ Generate Recommendations

Returns the top recommended products using the hybrid AI recommendation engine.

### Endpoint

```
GET /recommend
```

### Query Parameters

| Parameter | Description |
|------------|-------------|
| product_id | Selected product |
| mode | Recommendation strategy |

### Recommendation Modes

| Mode | Description |
|------|-------------|
| balanced | Balanced recommendations |
| eco | Sustainability first |
| similar | Most similar products |
| budget | Lower-priced alternatives |
| premium | High-end recommendations |

### Example Request

```http
GET /recommend?product_id=142&mode=balanced
```

### Example Response

```json
[
  {
    "product_name": "Adidas Supernova",
    "similarity_score": 0.91,
    "sustainability_score": 88,
    "rating": 4.7,
    "final_score": 0.89
  }
]
```

---

# 📄 Response Format

All endpoints return JSON responses.

Successful requests:

```json
{
    "success": true,
    "data": {}
}
```

Errors return an appropriate HTTP status code with an error message.

Example:

```json
{
    "detail": "Product not found"
}
```

---

# 🔒 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Request successful |
| 400 | Invalid request |
| 404 | Resource not found |
| 422 | Validation error |
| 500 | Internal server error |

---

# ⚡ Performance

The backend is designed to provide low-latency recommendations by:

- Loading the trained model only once during application startup.
- Keeping recommendation artifacts in memory.
- Using efficient vector operations for similarity computation.
- Returning lightweight JSON responses to minimize network overhead.

---

# 🧩 Backend Technologies

| Technology | Purpose |
|------------|---------|
| FastAPI | REST API Framework |
| Uvicorn | ASGI Server |
| Pandas | Data Processing |
| NumPy | Numerical Computation |
| Scikit-learn | Recommendation Model |
| Pydantic | Request Validation |
| Pickle | Model Serialization |

---

# 💻 Frontend Documentation

EcoChoice AI features a modern, responsive user interface built with **React**, **Vite**, and **Tailwind CSS**. The frontend communicates with the FastAPI backend through REST APIs and provides users with an intuitive way to search, compare, and discover sustainable products.

---

# 🏗 Frontend Architecture

```mermaid
flowchart LR

A[User]
--> B[React Application]

B --> C[Pages]

C --> D[Components]

D --> E[Axios API Service]

E --> F[FastAPI Backend]

F --> E

E --> D

D --> C

C --> B

B --> A
```

---

# 📂 Frontend Directory Structure

```text
frontend/
│
├── public/
│
├── src/
│   ├── api/
│   │   └── api.js
│   │
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── RecommendationCard.jsx
│   │   ├── ProductModal.jsx
│   │   ├── RecommendationModal.jsx
│   │   ├── ComparisonModal.jsx
│   │   └── Navbar.jsx
│   │
│   ├── pages/
│   │   └── Home.jsx
│   │
│   ├── assets/
│   ├── styles/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

# 🎨 User Interface Features

The frontend is designed to provide a clean, interactive, and responsive user experience.

### 🌙 Dark Mode

- Light/Dark theme support
- Improved readability
- Modern appearance

---

### 🔍 Smart Search

Users can:

- Search products instantly
- View autocomplete suggestions
- Select products quickly

---

### 📦 Product Cards

Each product card displays:

- Product Image
- Product Name
- Brand
- Category
- Price
- Rating
- Sustainability Score

---

### 🤖 Recommendation Cards

Each recommendation includes:

- AI Recommendation Score
- Similarity Score
- Sustainability Score
- Product Rating
- Price
- Recommendation Badge

---

### ⚖ Product Comparison

Users can compare products side by side, including:

- Price
- Ratings
- Sustainability Score
- Brand
- Category

---

# 📱 Responsive Design

The application is optimized for multiple screen sizes.

Supported devices:

- Desktop
- Laptop
- Tablet
- Mobile

Tailwind CSS utility classes are used to create a responsive layout without separate CSS files.

---

# 🔄 Frontend Workflow

```mermaid
sequenceDiagram

participant User
participant UI
participant API
participant Backend

User->>UI: Search Product

UI->>API: GET /search-products

API->>Backend: Request

Backend-->>API: JSON Response

API-->>UI: Product Suggestions

User->>UI: Select Product

UI->>API: GET /recommend

Backend-->>API: Recommendations

API-->>UI: Display Recommendation Cards
```

---

# ⚡ API Integration

The frontend communicates with the backend using **Axios**.

Main API operations include:

- Product Search
- Product Details
- Recommendation Generation

All requests are asynchronous, providing a smooth user experience without page reloads.

---

# 🧩 React Component Hierarchy

```mermaid
graph TD

App

App --> Navbar

App --> Home

Home --> SearchBar

Home --> ProductCard

Home --> RecommendationCard

Home --> ProductModal

Home --> RecommendationModal

Home --> ComparisonModal
```

---

# 🔧 State Management

React Hooks are used for managing application state.

Examples of managed state include:

- Selected Product
- Search Query
- Recommendation Mode
- Recommendation Results
- Theme (Dark/Light)
- Loading Indicators
- Modal Visibility

Using React Hooks keeps the application lightweight while ensuring efficient UI updates.

---

# 🎯 User Journey

```mermaid
flowchart TD

A[Open Application]

A --> B[Search Product]

B --> C[Select Product]

C --> D[Choose Recommendation Mode]

D --> E[Generate Recommendations]

E --> F[View Recommendation Cards]

F --> G[Open Product Details]

G --> H[Compare Products]

H --> I[Make Informed Purchase Decision]
```

---

# 🚀 Frontend Technologies

| Technology | Purpose |
|------------|---------|
| React.js | User Interface |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| Axios | API Communication |
| JavaScript (ES6+) | Application Logic |
| HTML5 | Structure |
| CSS3 | Responsive Layout |

---

# 🌟 Frontend Highlights

- Responsive UI
- Modern Design
- Fast Navigation
- Dark Mode Support
- Modular Components
- API-driven Architecture
- Interactive Product Comparison
- Multiple Recommendation Modes
- Clean and Reusable Code Structure

---

# ⚙️ Installation & Deployment Guide

This section explains how to set up and run EcoChoice AI locally, as well as deploy it to production.

---

# 📋 Prerequisites

Ensure the following software is installed before running the project:

| Software | Version |
|-----------|---------|
| Python | 3.10+ |
| Node.js | 18+ |
| npm | Latest |
| Git | Latest |
| Git LFS | Latest |

---

# 📥 Clone the Repository

```bash
git clone https://github.com/parvkhandelwal30/Ecochoice-AI.git

cd Ecochoice-AI
```

---

# 🐍 Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

### Windows

```bash
python -m venv venv

venv\Scripts\activate
```

### macOS/Linux

```bash
python3 -m venv venv

source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

---

# ▶️ Run the Backend

Start the FastAPI server:

```bash
uvicorn app:app --reload
```

The backend will be available at:

```
http://127.0.0.1:8000
```

Swagger Documentation:

```
http://127.0.0.1:8000/docs
```

---

# ⚛️ Frontend Setup

Open a new terminal.

Navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

---

# 🌐 Environment Variables

Create a `.env` file inside the frontend directory.

Example:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

For production:

```env
VITE_API_BASE_URL=https://ecochoice-ai-backend.onrender.com
```

---

# ▶️ Run the Frontend

Start the development server:

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

# 📂 Project Workflow

```mermaid
flowchart LR

A[Clone Repository]

A --> B[Install Backend Dependencies]

B --> C[Run FastAPI]

C --> D[Install Frontend Dependencies]

D --> E[Run React Application]

E --> F[Search Products]

F --> G[Generate Recommendations]
```

---

# ☁️ Deployment

## Backend

The backend is deployed using **Render**.

Deployment steps:

1. Push the backend code to GitHub.
2. Create a new Web Service on Render.
3. Connect the GitHub repository.
4. Configure the build and start commands.
5. Deploy the application.

### Build Command

```bash
pip install -r backend/requirements.txt
```

### Start Command

```bash
cd backend && uvicorn app:app --host 0.0.0.0 --port $PORT
```

---

## Frontend

The frontend is deployed using **Vercel**.

Deployment steps:

1. Import the GitHub repository.
2. Set the Root Directory to `frontend`.
3. Configure the environment variable:

```env
VITE_API_BASE_URL=https://ecochoice-ai-backend.onrender.com
```

4. Deploy the project.

---

# 🧠 Git LFS

The trained recommendation model (`model.pkl`) is large and managed using **Git Large File Storage (Git LFS)**.

Install Git LFS:

```bash
git lfs install
```

Track model files:

```bash
git lfs track "*.pkl"
```

Commit the tracking configuration:

```bash
git add .gitattributes

git commit -m "Configure Git LFS"
```

---

# 🛠 Troubleshooting

### Backend doesn't start

- Verify Python version (3.10+).
- Ensure all dependencies are installed.
- Confirm the virtual environment is activated.

---

### Frontend cannot connect to backend

- Check the `VITE_API_BASE_URL` value.
- Ensure the backend server is running.
- Verify CORS settings in FastAPI.

---

### Model loading fails

- Confirm `model.pkl` is present.
- If cloning the repository, run:

```bash
git lfs pull
```

---

### Port already in use

Backend:

```bash
uvicorn app:app --reload --port 8001
```

Frontend:

```bash
npm run dev -- --port 5174
```

---

# 🚀 Production Links

| Service | URL |
|----------|-----|
| Frontend | https://ecochoice-ai.vercel.app |
| Backend API | https://ecochoice-ai-backend.onrender.com |
| API Documentation | https://ecochoice-ai-backend.onrender.com/docs |

---

# 🤝 Contributing

Contributions are welcome!

To contribute:

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/new-feature
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push to your branch.

```bash
git push origin feature/new-feature
```

5. Open a Pull Request.

---

# 📄 License

This project is intended for educational and portfolio purposes. Feel free to explore, learn from, and build upon the ideas presented here while respecting the original work.

---

# 📸 Screenshots

> **Note:** Replace the placeholder image paths with actual screenshots from your project.

---

## 🏠 Home Page

![Home Page](screenshots/home.png)

The landing page allows users to search for products and choose different recommendation strategies.

---

## 🔍 Product Search

![Search](screenshots/search.png)

Users can search products using an autocomplete-enabled search bar for quick and efficient product selection.

---

## 🤖 AI Recommendations

![Recommendations](screenshots/recommendations.png)

The recommendation engine returns personalized suggestions ranked using:

- Semantic Similarity
- Sustainability Score
- Product Rating
- Selected Recommendation Mode

---

## ⚖️ Product Comparison

![Comparison](screenshots/comparison.png)

Users can compare products side-by-side to make informed purchasing decisions.

---

## 🌙 Dark Mode

![Dark Mode](screenshots/darkmode.png)

The application supports a responsive dark mode for improved accessibility and user experience.

---

# 📊 Results

The project successfully demonstrates the integration of Machine Learning with a modern full-stack web application.

### Achievements

- ✅ AI-powered recommendation engine
- ✅ Content-based filtering using NLP
- ✅ Sustainability-aware product ranking
- ✅ Responsive React frontend
- ✅ RESTful FastAPI backend
- ✅ Cloud deployment using Render and Vercel
- ✅ Interactive API documentation with Swagger
- ✅ Modular and scalable project architecture

---

# 📈 Performance Highlights

| Metric | Description |
|---------|-------------|
| Recommendation Strategy | Hybrid Content-Based Filtering |
| NLP Technique | TF-IDF Vectorization |
| Similarity Metric | Cosine Similarity |
| Backend Framework | FastAPI |
| Frontend Framework | React + Vite |
| Deployment | Render & Vercel |

---

# 🔮 Future Enhancements

The current implementation lays the foundation for several future improvements:

- 👤 User authentication and profiles
- ❤️ Personalized recommendations based on user history
- 🤝 Collaborative filtering
- 🧠 Transformer-based embeddings (e.g., Sentence-BERT)
- 📷 Image-based product recommendations
- 🛒 Shopping cart and wishlist integration
- 🌍 Real-time sustainability data from external APIs
- 📊 Recommendation analytics dashboard
- ☁️ Docker-based deployment
- 🧪 Automated testing and CI/CD pipelines

---

# 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Building full-stack web applications
- Designing recommendation systems
- Natural Language Processing (NLP)
- Feature engineering
- REST API development with FastAPI
- React component architecture
- Cloud deployment
- Git and Git LFS
- Debugging production deployment issues
- End-to-end software development lifecycle

---

# 🙏 Acknowledgements

Special thanks to the open-source community and the creators of the libraries and tools that made this project possible.

### Libraries & Frameworks

- FastAPI
- React
- Vite
- Tailwind CSS
- Scikit-learn
- Pandas
- NumPy
- Axios

---

# 👨‍💻 Author

**Parv Khandelwal**

Computer Science Engineering Student  
VIT Bhopal University

- 💼 LinkedIn: https://www.linkedin.com/in/parvkhandelwal30/
- 🐙 GitHub: https://github.com/parvkhandelwal30
- 📧 Email: parvkhandelwal30@gmail.com
---

# ⭐ Support

If you found this project useful or interesting:

- ⭐ Star this repository
- 🍴 Fork it
- 🛠️ Contribute to the project
- 📢 Share your feedback

Your support is greatly appreciated!

---

## 📜 Citation

If you use this project for learning or inspiration, please consider giving appropriate credit by linking back to this repository.

---

## 📄 License

This project is released under the **MIT License**.

See the `LICENSE` file for more details.
