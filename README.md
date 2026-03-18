# Sync Panel Integration

A Web App Integration Sync Panel for a B2B SaaS platform, allowing users to connect external services (like HubSpot, Salesforce, Slack) and handle bidirectional sync conflicts through a transparent and structured review process.

### 🌐 [Live Demo](https://sync-panel.vercel.app/)

## Features

- **Integrations List**: View connected apps and their sync health.
- **Real-time Search**: Dynamically filter integrations by name as you type.
- **Integration Detail**: High-level statistics, health status, and full sync history logs.
- **Conflict Resolution UI**: Interactive Side-by-Side viewer to resolve inbound data conflicts safely via the provided Portier API.
- **Universal Theme Switcher**: Toggle between the premium "Command Center" Dark Mode and a crisp Light Mode (persists to localStorage).
- **Visual Feedback**: Snappy circular loading spinners and high-contrast toast notifications for error handling.

## Tech Stack
- React 18 + TypeScript
- Vite
- React Router 7 (SPA Routing)
- Lucide React (Icons)
- React Hot Toast (Notifications)
- CSS Modules (Vanilla CSS implementation)
- Docker + Nginx (Deployment)

---

## 🚀 How to Run Locally

### Approach 1: Node.js (Development Mode)
You must have Node.js installed (v18+ recommended).

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.


### Approach 2: Docker Environment
This project includes a multi-stage Dockerfile that builds the production assets via Node and serves them using an Nginx alpine container.

1. **Build the Docker Image**:
   In the root directory where the `Dockerfile` is located, run:
   ```bash
   docker build -t sync-panel-app .
   ```

2. **Run the Container**:
   ```bash
   docker run -p 8080:80 sync-panel-app
   ```

3. **View the Application**:
   Open your browser and navigate to `http://localhost:8080`

## Implementation Details & Architecture
- **Architecture**: Follows a clean separation of concerns: API Service Layer (`/services`), Pure UI Components (`/components`), Smart Pages (`/pages`), and Centralized Types (`/types`).
- **Theme Implementation**: Built using CSS Variable overrides (`[data-theme='light']`) to ensure smooth transitions without CSS-in-JS overhead.
- **API Integration**: Connects to the Portier Sync API via `GET` requests with `application_id` query params. 
- **Detailed Error Handling**: Parses backend JSON error messages (e.g., `invalid_application_id`) to provide specific user feedback via global toasts and dedicated error states.
