# garrett.beatty.codes

My personal website built with Astro, featuring a NYC subway-themed design with smooth page transitions.

## Features

- NYC subway-inspired design
- Interactive subway map navigation
- Smooth page transitions
- Responsive layout
- Tile pattern backgrounds
- Mobile-friendly

## Tech Stack

- [Astro](https://astro.build) - Static site generator
- CSS3 for styling and animations
- View Transitions API for smooth page transitions

## Development

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview the production build:
```bash
npm run preview
```

## Deployment

Hosted on Cloudflare Workers (static assets). Pushes to `master` are built and deployed by Cloudflare Workers Builds. The resume at `/GarrettBeattyResume.pdf` is fetched live from the [resume repo](https://github.com/GarrettBeatty/resume) by [worker/index.js](worker/index.js) and cached for an hour, so resume updates need no redeploy.

## License

MIT License - See LICENSE file for details

## Author

Garrett Beatty 