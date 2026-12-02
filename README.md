# Library Fine App - CI/CD Lab

![CI/CD](https://github.com/saurabhburnwal/cicd-pipeline-lab7/actions/workflows/ci-cd.yml/badge.svg)

A small Node.js app (no dependencies) used to practise CI/CD with two tools:

- **Jenkins** (`Jenkinsfile`): Checkout → Test → Build → Deploy (Docker container on port 3000) → Smoke Test
- **GitHub Actions** (`.github/workflows/ci-cd.yml`): test → build → deploy to GitHub Pages

```bash
npm test         # unit tests (node:test)
npm run build    # builds the website into dist/
npm start        # serves dist/ on http://localhost:3000
```
