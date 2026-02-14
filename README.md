<div align="center">

# LUFSMeter Pro

**Calculates broadcast-standard loudness metrics (integrated LUFS, true peak, loudness range) for audio files to ensure platform compliance**

![Next.js](https://img.shields.io/badge/Next.js-333?style=flat-square) ![FFmpeg (server-side)](https://img.shields.io/badge/FFmpeg%20(server--side)-333?style=flat-square) ![Web Audio API](https://img.shields.io/badge/Web%20Audio%20API-333?style=flat-square) ![Canvas](https://img.shields.io/badge/Canvas-333?style=flat-square)
![Utility Tool](https://img.shields.io/badge/Utility-Tool-success?style=flat-square)
![Type](https://img.shields.io/badge/Type-Web%20App-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-14%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Podcasters and YouTubers need expensive DAW software to check if audio meets platform loudness standards (-14 LUFS for YouTube, -16 for podcasts), leading to rejected uploads or poor listening experiences

## Who Is This For?

Podcasters, YouTube creators, and audio editors needing quick loudness compliance checks without professional software


## Inspiration

Built based on trending product categories and market analysis of high-demand utility tools.


## Features

- **Server-side FFmpeg audio processing to calculate integrated LUFS, loudness range (LRA), and true peak**
- **Real-time waveform visualization with loudness overlay graph**
- **Platform-specific compliance checking (YouTube, Spotify, Apple Podcasts) with auto-normalization suggestions**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js | Core dependency |
| FFmpeg (server-side) | Core dependency |
| Web Audio API | Core dependency |
| Canvas | Core dependency |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-lufsmeter-pro.git
cd mvp-lufsmeter-pro
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Core Workflows

**1. Server-side FFmpeg audio processing to calculate integrated LUFS, loudness range (LRA), and true peak**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Real-time waveform visualization with loudness overlay graph**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Platform-specific compliance checking (YouTube, Spotify, Apple Podcasts) with auto-normalization suggestions**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 14/14**

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles
│   └── components/       # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
