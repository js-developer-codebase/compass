# Setup Guide

## Prerequisites

- **Git** and **Node.js** installed on your machine.
- An **[Appwrite](https://appwrite.io/)** account (Cloud or self-hosted).

---

## 1. Environment Variables

Create a `.env.local` file in the project root directory with the following variables:

```env
# Disable Next.js telemetry (optional)
NEXT_TELEMETRY_DISABLED=1

# App base URL
NEXT_PUBLIC_APP_BASE_URL=http://localhost:3000

# Appwrite project and key
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
NEXT_PUBLIC_APPWRITE_PROJECT=XXXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_APPWRITE_IMAGES_BUCKET_ID=XXXXXXXXXXXXXXXXXXX
NEXT_APPWRITE_KEY=standard_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX

# Appwrite database and collection IDs
NEXT_PUBLIC_APPWRITE_DATABASE_ID=XXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_APPWRITE_MEMBERS_ID=XXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_APPWRITE_PROJECTS_ID=XXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_APPWRITE_TASKS_ID=XXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_APPWRITE_WORKSPACES_ID=XXXXXXXXXXXXXXXXXXX
```

---

## 2. Appwrite Project & API Key

### Get Endpoint and Project ID

1. Log in to **[Appwrite](https://appwrite.io/)** and create a new project (**Dashboard** > **Create Project**).
2. Navigate to **Settings** > **Overview** > **API Credentials**.
3. Copy the **Endpoint** and **Project ID** into `.env.local` as `NEXT_PUBLIC_APPWRITE_ENDPOINT` and `NEXT_PUBLIC_APPWRITE_PROJECT`.

### Generate an API Key

1. In your Appwrite project, go to **Overview** > **Integrations** > **API Keys** > **Create API Key**.
2. Set the following:
   - **Name**: `web-app` (or any preferred name)
   - **Expiration Time**: Never
   - **Scopes**: `auth`, `session.write`, `users.read`
3. Copy the generated key into `.env.local` as `NEXT_APPWRITE_KEY`.

---

## 3. Database & Collections

### Create the Database

1. Go to the **Databases** tab in Appwrite and create a new database.
2. Copy the **Database ID** into `.env.local` as `NEXT_PUBLIC_APPWRITE_DATABASE_ID`.

### Create Collections and Attributes

Create the following 4 collections inside your database and copy each **Collection ID** to its corresponding variable in `.env.local`:

#### 1. `Tasks` (`NEXT_PUBLIC_APPWRITE_TASKS_ID`)
- `workspaceId` — String, Required, Size: `50`
- `name` — String, Required, Size: `256`
- `projectId` — String, Required, Size: `50`
- `assigneeId` — String, Required, Size: `50`
- `description` — String, Optional, Size: `2048`
- `dueDate` — DateTime, Required
- `status` — Enum, Required (`BACKLOG`, `TODO`, `IN_PROGRESS`, `IN_REVIEW`, `DONE`)
- `position` — Integer, Required, Min: `1000`, Max: `1000000`

**Index for `Tasks`:**
- Go to **Tasks** > **Indexes** > **Create Index**:
  - **Name**: `task_name`
  - **Type**: Full Text
  - **Attribute**: `name`
  - **Order**: `DESC`

#### 2. `Projects` (`NEXT_PUBLIC_APPWRITE_PROJECTS_ID`)
- `workspaceId` — String, Required, Size: `50`
- `imageId` — String, Optional, Size: `50`
- `name` — String, Required, Size: `256`

#### 3. `Members` (`NEXT_PUBLIC_APPWRITE_MEMBERS_ID`)
- `userId` — String, Required, Size: `50`
- `workspaceId` — String, Required, Size: `50`
- `role` — Enum, Required (`ADMIN`, `MEMBER`)

#### 4. `Workspaces` (`NEXT_PUBLIC_APPWRITE_WORKSPACES_ID`)
- `name` — String, Required, Size: `256`
- `userId` — String, Required, Size: `50`
- `imageId` — String, Optional, Size: `50`
- `inviteCode` — String, Required, Size: `10`

### Collection Permissions

For **each** of the 4 collections above:
1. Navigate to **Settings** > **Permissions**.
2. Add the role **All Users** with **Create**, **Read**, **Update**, and **Delete** permissions, then click **Update**.

---

## 4. Storage Bucket for Images

1. Go to the **Storage** tab in Appwrite and create a new bucket (e.g., `images`).
2. Configure bucket settings:
   - **Permissions**: Add **All Users** with **Create**, **Read**, **Update**, and **Delete** permissions.
   - **Maximum File Size**: `1 MB`
   - **Allowed File Extensions**: `jpg`, `png`, `jpeg`
3. Copy the **Bucket ID** into `.env.local` as `NEXT_PUBLIC_APPWRITE_IMAGES_BUCKET_ID`.

---

## 5. OAuth Configuration (Optional)

### Google OAuth

1. In Appwrite, go to **Auth** > **Settings**, enable **Google**, and copy the **Redirect URI**.
2. In the [Google Cloud Console](https://console.cloud.google.com), create a project, configure the OAuth consent screen, and create **OAuth 2.0 credentials** with the Appwrite Redirect URI as the **Authorized Redirect URI**.
3. Paste the generated **Client ID** and **Client Secret** into Appwrite's Google Auth settings and click **Update**.

### GitHub OAuth

1. In Appwrite, go to **Auth** > **Settings**, enable **GitHub**, and copy the **Redirect URI**.
2. In [GitHub Developer Settings](https://github.com/settings/developers) > **OAuth Apps** > **New OAuth App**:
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization Callback URL**: Paste the Redirect URI from Appwrite.
3. Paste the generated **Client ID** and **Client Secret** into Appwrite's GitHub Auth settings and click **Update**.

---

## 6. Install & Run

Install dependencies:

```bash
npm install --legacy-peer-deps
# or
pnpm install --legacy-peer-deps
# or
yarn install --legacy-peer-deps
```

Start the development server:

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open `http://localhost:3000` in your browser.
