import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const indexHtml = path.join(distDir, 'index.html');

if (fs.existsSync(indexHtml)) {
  // Create 404.html fallback for static hosts (GitHub Pages, etc.)
  fs.copyFileSync(indexHtml, path.join(distDir, '404.html'));

  const staticRoutes = [
    'projects',
    'security',
    'embedded',
    'autonomous',
    'blog',
    'journal',
    'about',
    'contact',
    'projects/chip8-emulator-c',
    'projects/c-bank-management-system',
    'projects/mars-ops-colony-simulator',
    'projects/autorat-recon-automation',
    'projects/nuclei-radar-aggregator',
    'projects/docker-flask-microservices-lab',
    'projects/bat-cave-cybersecurity-vault',
    'projects/custom-elf-packer-parser',
    'projects/android-security-experiments',
    'projects/drone-telemetry-dashboard',
    'projects/autonomous-drone-simulation',
    'projects/multi-drone-coordination-simulator',
    'projects/secure-drone-comms-lab',
    'projects/embedded-flight-system-experiments',
    'blog/ld-preload-hooking',
    'blog/n1njashop-icmtc-2025',
    'blog/esp32-s3-usbc-hardware-architecture',
    'blog/stripped-and-unstripped-binaries',
    'blog/elf-got-plt-dynamic-linking',
    'blog/uav-telemetry-framing-security',
    'blog/what-is-pe',
    'blog/htb-sau-walkthrough',
    'blog/htb-pc-walkthrough',
  ];

  for (const route of staticRoutes) {
    const routeDir = path.join(distDir, route);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.copyFileSync(indexHtml, path.join(routeDir, 'index.html'));
  }

  console.log(`[generate-static-meta] Generated 404.html and ${staticRoutes.length} static route entrypoints in dist/`);
}
