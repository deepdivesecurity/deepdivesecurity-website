<a id="readme-top"></a>

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <img src="./assets/images/logo.jpeg" alt="Repo Template Logo" width="160" height="160">

  <h3 align="center">DeepDiveSecurity</h3>

  <p align="center">
    DeepDiveSecurity.ca Blog
    <br />
    <a href="https://github.com/deepdivesecurity/deepdivesecurity-website/issues/new?labels=bug&template=01-bug-report.yml">Report Bug</a>
    &middot;
    <a href="https://github.com/deepdivesecurity/deepdivesecurity-website/issues/new?labels=enhancement&template=02-feature-request.yml">Request Feature</a>
  </p>

  <!-- BADGES -->

[![CodeQL](https://github.com/deepdivesecurity/deepdivesecurity-website/actions/workflows/github-code-scanning/codeql/badge.svg)](https://github.com/deepdivesecurity/deepdivesecurity-website/actions/workflows/github-code-scanning/codeql)
[![DAST](https://github.com/deepdivesecurity/deepdivesecurity-website/actions/workflows/dast.yml/badge.svg)](https://github.com/deepdivesecurity/deepdivesecurity-website/actions/workflows/dast.yml)
[![Release Please](https://github.com/deepdivesecurity/deepdivesecurity-website/actions/workflows/release-please.yml/badge.svg)](https://github.com/deepdivesecurity/deepdivesecurity-website/actions/workflows/release-please.yml)
[![Staging](https://img.shields.io/github/check-runs/deepdivesecurity/deepdivesecurity-website/develop?nameFilter=Workers%20Builds%3A%20deepdivesecurity-website&label=Staging&logo=cloudflare)](https://github.com/deepdivesecurity/deepdivesecurity-website/commits/develop)
[![Production](https://img.shields.io/github/check-runs/deepdivesecurity/deepdivesecurity-website/main?nameFilter=Workers%20Builds%3A%20deepdivesecurity-website&label=Production&logo=cloudflare)](https://github.com/deepdivesecurity/deepdivesecurity-website/commits/main)

</div>

<!-- ABOUT THE PROJECT -->

## About The Project

deepdivesecurity-website hosts the deepdivesecurity.ca website content.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->

## Getting Started

### Prerequisites

- Node
- Pre-commit
- Astro
- CloudFlare CF CLI

### Installation

1. Clone the repo

   ```sh
   git clone https://github.com/deepdivesecurity/deepdivesecurity-website.git
   ```

2. Navigate to the project directory
   ```sh
   cd deepdivesecurity-website
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Usage

- TBD

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Project Structure

```text
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── content/
│   ├── layouts/
│   ├── pages/
│   ├── styles/
│   ├── consts.ts
│   └── content.config.ts
├── astro.config.mjs
├── cloudflare.config.ts
├── README.md
├── package.json
└── tsconfig.json
```

## Commands

All commands are run from the root of the project, from a terminal:

| Command                    | Action                                           |
| :------------------------- | :----------------------------------------------- |
| `npm install`              | Installs dependencies                            |
| `npm run dev`              | Starts local dev server at `localhost:4321`      |
| `npm run build`            | Build your production site to `./dist/`          |
| `npm run preview`          | Preview your build locally, before deploying     |
| `npm run astro ...`        | Run CLI commands like `astro add`, `astro check` |
| `npx cf dev`               | Starts local dev server at `localhost:4321`      |
| `npx cf build`             | CloudFlare build command for worker              |
| `npx cf deploy --prebuilt` | CloudFlare deploy command for worker             |

## Roadmap

See the [open issues](https://github.com/deepdivesecurity/deepdivesecurity-website/issues) for a complete list of proposed features and known issues.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Additional Documentation/References

- N/A

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## License

All Rights Reserved.

<p align="right">(<a href="#readme-top">back to top</a>)</p>
