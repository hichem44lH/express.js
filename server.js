const express = require('express');
const path = require('path');
const app = express();

// ─── Working Hours Middleware ───────────────────────────────────────────────
function workingHoursMiddleware(req, res, next) {
  const now = new Date();
  const day = now.getDay();   // 0 = Sunday, 6 = Saturday
  const hour = now.getHours(); // 0–23

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) {
    next();
  } else {
    res.status(503).sendFile(path.join(__dirname, 'views', 'closed.html'));
  }
}

// ─── Static Files & Middleware ──────────────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public')));
app.use(workingHoursMiddleware);

// ─── Routes ─────────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'services.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// ─── Start Server ────────────────────────────────────────────────────────────
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`⏰ Available Monday–Friday, 9:00–17:00`);
});
