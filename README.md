## About the project

This project is build using Next.js and Convex, it also uses Tailwind CSS and Shadcn UI for styling and components. And Better Auth with Convex for Authentication.

Helpful Docs:

- [Shadcn](https://ui.shadcn.com)
- [Better Auth](https://better-auth.com)
- [Convex Better Auth](https://convex-better-auth.netlify.app)
- [Convex Docs](https://docs.convex.dev)

## How to Get Started

- Install Bun using the following command:

  ```bash
  npm i -g bun
  ```

- Install Dependencies using the following command:

  ```bash
  bun install
  ```

- Create a account on [Convex](https://convex.dev)

- Setup Environment Variables

  ```bash
  bun run convex dev --until-success
  ```

  This will create a `.env.local` file in the project, you will need to manually set the following variables:

  ```bash
  ### Variables to be manually set for both cloud and self hosted
  NEXT_PUBLIC_SITE_URL=http://localhost:3000

  ### Variables to be manually set for cloud only, this is same as NEXT_PUBLIC_CONVEX_URL but ends with .site
  NEXT_PUBLIC_CONVEX_SITE_URL=https://adjective-animal-123.convex.site
  ```

  You will also need set some enviornment in convex for this to work, ask me for the google oauth variables.

  ```bash
  bunx convex env set BETTER_AUTH_SECRET=$(openssl rand -base64 32)
  bunx convex env set SITE_URL=http://localhost:3000
  bunx convex env set GOOGLE_AUTH_CLIENT_ID=
  bunx convex env set GOOGLE_AUTH_CLIENT_SECRET=
  ```

- Run the project using the following command:
  ```bash
  bun run dev
  ```
