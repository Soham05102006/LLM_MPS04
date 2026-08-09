---
description: How to run the LLM Student Monitoring System (all 3 portals)
---

# Running the LLM Student Monitoring System

// turbo-all

## Start all three portals

1. Start the **main login portal** (port 5173)
```bash
cd c:\Users\HP\Desktop\LLM_MPS04 && npm run dev
```

2. Start the **student portal** (port 5174)
```bash
cd c:\Users\HP\Desktop\LLM_MPS04\interface\student && npm run dev
```

3. Start the **faculty portal** (port 5175)
```bash
cd c:\Users\HP\Desktop\LLM_MPS04\interface\faculty && npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Demo Login Credentials
| Role    | Email                  | Password     |
|---------|------------------------|--------------|
| Faculty | faculty@college.edu    | faculty123   |
| Student | student@college.edu    | student123   |

## How the login flow works
- The login portal (5173) handles authentication.
- On successful login, it redirects to the appropriate sub-portal:
  - **Student** → `http://localhost:5174`
  - **Faculty** → `http://localhost:5175`
