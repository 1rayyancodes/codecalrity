# CodeClarity

**Understand your codebase. Visualize its structure. Analyze its dependencies.**

CodeClarity is a full-stack codebase analysis platform designed to help developers understand and explore JavaScript and TypeScript projects through interactive visualizations and automated analysis.

Instead of manually exploring hundreds of files, CodeClarity provides insights into project architecture, file dependencies, circular references, and the potential impact of code changes.

## Features

### 1. Project Upload and Analysis
- Upload project ZIP files.
- Automatically extract and scan project files.
- Analyze JavaScript and TypeScript source code.

### 2. Dependency Graph
- Visualize relationships between project files.
- Explore imports and exports.
- Navigate dependencies through an interactive graph.

### 3. Architecture Analysis
- Explore the project folder structure.
- View file and folder organization.
- Analyze file-type distribution.

### 4. Circular Dependency Detection
- Identify circular dependencies between files.
- Visualize dependency cycles.

### 5. Change Impact Analysis
- Identify files that depend on a selected file.
- Understand which parts of a project may be affected by changes.

### 6. Code Intelligence
- Explore code-related insights.
- Understand relationships between source files.

### 7. Project Statistics
- View project file and folder counts.
- Analyze imports and exports.
- Identify frequently imported files.

### 8. AI-Powered Project Q&A
- Ask questions about your project.
- Access project-related answers and chat history.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Backend | NestJS, Node.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Visualization | React Flow (@xyflow/react) |
| Code Analysis | TypeScript Compiler API |

## Project Structure

```text
CodeClarity/
│
├── frontend/       # Next.js frontend
│
├── backend/        # NestJS backend
│
└── README.md       # Project documentation
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/1rayyancodes/codecalrity.git
```

```bash
cd codecalrity
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Configure the required environment variables for the backend, including your PostgreSQL database connection.

Create your local `.env` file using the project's required configuration.

Do not commit passwords, API keys, or other secrets.

### 5. Run the Backend

```bash
npm run start:dev
```

### 6. Run the Frontend

In another terminal:

```bash
npm run dev
```

Open the application at:

http://localhost:3000

## Project Goal

The goal of CodeClarity is to simplify codebase understanding by transforming complex project structures and dependencies into clear, interactive visual insights.

## Project Status

Core features implemented and tested. Further improvements and enhancements may be added in future updates.

**CodeClarity — Making complex codebases easier to understand.**
