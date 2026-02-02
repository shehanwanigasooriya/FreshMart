# How to Deploy FreshMart

FreshMart is built with Vite, React, and Tailwind, making it extremely easy to deploy on modern frontend platforms like **Vercel** or **Netlify**.

## Prerequisites
1.  A [GitHub](https://github.com/) account.
2.  A [Supabase](https://supabase.com/) project (for the database).

## Option 1: Deploy to Vercel (Recommended)

1.  **Push to GitHub**:
    - Commit all your changes and push your code to a new GitHub repository.

2.  **Import to Vercel**:
    - Log in to Vercel.
    - Click **"Add New..."** -> **"Project"**.
    - Select your `obsidian-zenith` (or whatever you named it) repository.

3.  **Configure Build**:
    - Vercel automatically detects Vite.
    - **Build Command**: `npm run build`
    - **Output Directory**: `dist`

4.  **Environment Variables**:
    - In the deployment screen, look for "Environment Variables".
    - Add the keys from your local `.env` file:
        - `VITE_SUPABASE_URL`: (Your URL)
        - `VITE_SUPABASE_ANON_KEY`: (Your Key)

5.  **Deploy**:
    - Click **"Deploy"**.
    - In 1-2 minutes, you will get a global URL (e.g., `https://freshmart-app.vercel.app`).

## Option 2: Deploy to Netlify

1.  Log in to Netlify and click **"Add new site"** -> **"Import from Git"**.
2.  Connect GitHub and choose your repo.
3.  **Build Settings**:
    - **Build command**: `npm run build`
    - **Publish directory**: `dist`
4.  **Environment variables**: Click "Show advanced" or go to Site Settings later to add your Supabase keys.
5.  Click **"Deploy site"**.

## Connecting the Database
Since the deployed app is on a public URL, ensure your Supabase "Row Level Security" (RLS) policies are configured correctly if you plan to restrict access. For this demo, we used public policies, which is fine for testing.

## Troubleshooting
- **404 on Refresh**: If you refresh a page like `/admin/inventory` and get a 404, you need to add a rewrite rule.
    - **Vercel**: Create a `vercel.json` in the root:
      ```json
      {
        "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
      }
      ```
    - **Netlify**: Create a `_redirects` file in the `public` folder:
      ```
      /*  /index.html  200
      ```
