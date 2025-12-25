# Dashboard UI

A pixel-perfect recreation of a modern dashboard design, built with React, Tailwind CSS, and Recharts.

![Dashboard Preview](./dashboard_verification_1766650766792.png)
*(Note: Ensure the screenshot is in the same directory or update the path to your assets folder)*

## Features

-   **Pixel-Perfect Layout**: High-fidelity implementation of the reference design.
-   **Responsive Navigation**: Sidebar with collapsible sections and active states.
-   **Data Visualization**:
    -   **Stats Row**: Custom-styled metric cards (Revenue, Top Sales, etc.).
    -   **Middle Section**: Platform filters and custom bar visualizations.
    -   **Bottom Section**: Complex area/bar charts and line charts using `recharts`.
-   **Modern Tech Stack**: Built with Vite for speed and Tailwind CSS for styling.

## Tech Stack

-   **Framework**: React (Vite)
-   **Styling**: Tailwind CSS (v3)
-   **Icons**: Lucide React
-   **Charts**: Recharts
-   **Language**: TypeScript

## Getting Started

1.  **Clone the repository**
    ```bash
    git clone https://github.com/GhostRider9211/dashboardUI.git
    cd dashboardUI
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

## Project Structure

```
src/
├── components/
│   ├── dashboard/       # Dashboard-specific widgets (Stats, Charts)
│   ├── layout/          # Layout wrappers (Sidebar, Header)
├── pages/               # Main page views
├── App.tsx              # Entry point
└── index.css            # Tailwind directives and global styles
```

## License

MIT
