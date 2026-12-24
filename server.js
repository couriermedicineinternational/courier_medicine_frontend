import express from 'express';
import compression from 'compression';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

// Enable gzip/deflate compression for fast asset transfers
app.use(compression());

// Serve hashed static assets (JS, CSS) with aggressive long-term caching (1 year)
app.use('/assets', express.static(path.join(__dirname, 'dist', 'assets'), {
  maxAge: '1y',
  immutable: true
}));

// Serve other static files (favicon, images) with moderate caching
app.use(express.static(path.join(__dirname, 'dist'), {
  maxAge: '1h',
  setHeaders: (res, filePath) => {
    // index.html should not be cached long-term to pick up new deployments
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));

// Explicit static file routes for SEO bots
app.get('/robots.txt', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'robots.txt'));
});

app.get('/sitemap.xml', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'sitemap.xml'));
});

app.get('/googlef5645ebef820ac0a.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'googlef5645ebef820ac0a.html'));
});

app.get('/BingSiteAuth.xml', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'BingSiteAuth.xml'));
});

// Handle React Router SPA routing fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Frontend production server running on port ${PORT}`);
});
