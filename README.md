# JL Wedding Invitation Platform

This is a Next.js project for the JL Wedding Invitation Platform.

## Getting Started

1.  **Environment Setup**:
    Copy `.env.example` to `.env.local` and fill in the required values.
    ```bash
    cp .env.example .env.local
    ```

2.  **Database Setup**:
    Run the migration in `supabase/migrations/0000_initial_schema.sql` in your Supabase SQL Editor.

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

*   `src/app`: App Router pages.
*   `src/components`: Reusable components.
*   `src/lib`: Library code (Supabase, Redis, R2).
*   `src/store`: Zustand store.
*   `supabase/migrations`: SQL migrations.

## Tech Stack

*   Next.js 14 (App Router)
*   Tailwind CSS
*   Supabase (Auth, Database)
*   Redis (Upstash)
*   Cloudflare R2
