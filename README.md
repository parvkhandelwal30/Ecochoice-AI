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
