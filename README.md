<div align="center">
  <img src="https://raw.githubusercontent.com/CyprianFusi/digital-twin/main/assets/binati_logo.png" alt="BINATI AI Logo" width="75"/><strong></strong>

  # AI Digital Twin

  _By **BINATI AInalytics**_
</div>

> An intelligent conversational AI application that serves as a digital twin for Cyprian Fusi, powered by OpenAI's GPT-4o-mini. The application enables visitors to interact with an AI assistant that represents Cyprian's professional background, expertise, and knowledge in AI Engineering and Data Science.

## Live Demo

**Production URL:** [https://d3s3k7wvu5xcne.cloudfront.net/](https://d3s3k7wvu5xcne.cloudfront.net/)

# Screenshots
![DT Demo](assets/ui_1.png)
![DT Demo](assets/ui_2.png)
![DT Demo](assets/ui_3.png)
![DT Demo](assets/ui_4.png)

## Features

- **Intelligent Conversational AI**: Powered by OpenAI GPT-4o-mini for natural, context-aware responses
- **Persistent Memory**: Conversation history stored with session management (supports both local and AWS S3 storage)
- **Modern UI**: Responsive, gradient-styled interface built with Next.js and Tailwind CSS
- **RESTful API**: FastAPI backend with comprehensive endpoints for chat and conversation management
- **Session Management**: Unique session IDs for tracking individual conversations
- **Context Window**: Maintains last 10 messages for optimal conversation flow
- **Cloud Deployment**: Serverless architecture on AWS Lambda with CloudFront CDN

## Tech Stack

### Backend
- **FastAPI** - Modern, high-performance Python web framework
- **OpenAI API** - GPT-4o-mini model for AI responses
- **Uvicorn** - ASGI server for production
- **Boto3** - AWS SDK for S3 storage integration
- **Python-dotenv** - Environment variable management

### Frontend
- **Next.js 16** - React framework with server-side rendering
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide React** - Icon library

### Infrastructure
- **AWS Lambda** - Serverless compute
- **AWS S3** - Conversation storage
- **AWS CloudFront** - Content delivery network
- **CORS** - Cross-origin resource sharing support

## Architecture

```
┌─────────────────┐
│   CloudFront    │ (CDN)
└────────┬────────┘
         │
    ┌────▼────┐
    │ Next.js │ (Frontend - Static Export)
    │  React  │
    └────┬────┘
         │
         │ HTTPS
         │
    ┌────▼────────┐
    │   FastAPI   │ (Backend API)
    │   Lambda    │
    └────┬────────┘
         │
    ┌────▼────┐
    │ OpenAI  │ (GPT-4o-mini)
    │   API   │
    └─────────┘

    ┌─────────┐
    │   S3    │ (Conversation Storage)
    └─────────┘
```

## Getting Started

### Prerequisites

- Python 3.13 or higher
- Node.js 20 or higher
- OpenAI API key
- AWS account (for S3 storage, optional for local development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/CyprianFusi/digital-twin.git
   cd digital-twin
   ```

2. **Backend Setup**
   ```bash
   # Install Python dependencies
   pip install -e .

   # Or using uv (recommended)
   uv sync
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```

4. **Environment Configuration**

   Create a `.env` file in the `backend` directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   CORS_ORIGINS=http://localhost:3000,https://d3s3k7wvu5xcne.cloudfront.net

   # Optional: For S3 storage
   USE_S3=false
   S3_BUCKET=your-bucket-name
   MEMORY_DIR=../memory
   ```

### Running Locally

1. **Start the Backend Server**
   ```bash
   cd backend
   python server.py
   ```
   The API will be available at `http://localhost:8000`

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   The application will be available at `http://localhost:3000`

## API Documentation

### Endpoints

#### `GET /`
Returns API information and configuration status.

**Response:**
```json
{
  "message": "AI Digital Twin API",
  "memory_enabled": true,
  "storage": "S3"
}
```

#### `GET /health`
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "use_s3": false
}
```

#### `POST /chat`
Send a message to the AI Digital Twin.

**Request Body:**
```json
{
  "message": "Tell me about your experience with AI",
  "session_id": "optional-session-id"
}
```

**Response:**
```json
{
  "response": "I have over two decades of experience...",
  "session_id": "uuid-generated-or-provided"
}
```

#### `GET /conversation/{session_id}`
Retrieve conversation history for a specific session.

**Response:**
```json
{
  "session_id": "session-uuid",
  "messages": [
    {
      "role": "user",
      "content": "Hello",
      "timestamp": "2026-01-03T10:00:00"
    },
    {
      "role": "assistant",
      "content": "Hi! How can I help you?",
      "timestamp": "2026-01-03T10:00:01"
    }
  ]
}
```

## Deployment

The application is deployed using a serverless architecture on AWS:

1. **Backend**: Deployed as AWS Lambda function with API Gateway
2. **Frontend**: Static export deployed to S3 and served via CloudFront CDN
3. **Storage**: Conversation history stored in S3 bucket

### Deployment Script

The project includes a deployment script (`backend/deploy.py`) that packages and deploys the Lambda function:

```bash
cd backend
python deploy.py
```

### Frontend Build

```bash
cd frontend
npm run build
```

This creates a static export in the `out/` directory ready for S3 deployment.

## Project Structure

```
twin/
├── backend/
│   ├── server.py           # FastAPI application
│   ├── context.py          # AI system prompt and context
│   ├── resources.py        # Resource management
│   ├── deploy.py           # AWS Lambda deployment script
│   ├── lambda_handler.py   # AWS Lambda entry point
│   ├── requirements.txt    # Python dependencies
│   └── .env               # Environment variables
├── frontend/
│   ├── app/
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Home page
│   ├── components/
│   │   └── twin.tsx       # Chat component
│   ├── public/            # Static assets
│   └── package.json       # Node dependencies
├── memory/                 # Local conversation storage
├── pyproject.toml         # Python project configuration
└── README.md             # Project documentation
```

## Environment Variables

### Backend

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `OPENAI_API_KEY` | OpenAI API key | - | Yes |
| `CORS_ORIGINS` | Allowed CORS origins | `http://localhost:3000` | No |
| `USE_S3` | Enable S3 storage | `false` | No |
| `S3_BUCKET` | S3 bucket name | - | If USE_S3=true |
| `MEMORY_DIR` | Local storage directory | `../memory` | No |

### Frontend

The frontend uses environment variables for API endpoint configuration. Update `next.config.ts` for production API URL.

## Author

**Cyprian Fusi**
- AI Engineering Leader & Data Scientist
- MSc Data Science and AI - Oxford Brookes University
- MSc Electrical Engineering - TU Berlin
- [GitHub](https://github.com/CyprianFusi)
- [LinkedIn](https://www.linkedin.com/in/cyprian-fusi-76b24883/)

## License

Copyright © 2026 Binati AInalytics

## Acknowledgments

- Built with OpenAI's GPT-4o-mini
- Deployed on AWS serverless infrastructure
- UI powered by Next.js and Tailwind CSS
