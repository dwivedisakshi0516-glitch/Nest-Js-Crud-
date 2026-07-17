# Theme Implementation Guide

## Quick Reference

### 1. Enable Theme on New Pages
```html
<!-- Add data-theme attribute to html tag -->
<html lang="en" data-theme="light">

<!-- Add theme toggle button -->
<button class="theme-toggle" id="themeToggle" title="Toggle theme" aria-label="Toggle dark mode"></button>

<!-- Add theme management script -->
<script>
  const theme = localStorage.getItem('tasknest_theme') || 'light';
  document.documentElement.setAttribute('data-theme', theme);
  
  document.getElementById('themeToggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('tasknest_theme', next);
  });
</script>
```

### 2. Define Theme Colors
```css
:root[data-theme="light"] {
  --bg: #f8fafc;
  --bg-gradient-1: rgba(56, 189, 248, 0.08);
  --bg-gradient-2: rgba(34, 197, 94, 0.06);
  --panel: rgba(255, 255, 255, 0.95);
  --border: rgba(15, 23, 42, 0.08);
  --text: #0f172a;
  --text-heading: #020617;
  --muted: #475569;
  --surface: #ffffff;
  --surface-hover: #f1f5f9;
  --shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 20px 50px rgba(0, 0, 0, 0.08);
  --accent: #0ea5e9;
  --accent-2: #22c55e;
  --accent-light: rgba(14, 165, 233, 0.1);
  --danger: #ef4444;
  --danger-light: rgba(239, 68, 68, 0.1);
}

:root[data-theme="dark"] {
  --bg: #0a0e1a;
  --bg-gradient-1: rgba(56, 189, 248, 0.15);
  --bg-gradient-2: rgba(34, 197, 94, 0.1);
  --panel: rgba(15, 23, 42, 0.95);
  --border: rgba(255, 255, 255, 0.08);
  --text: #e2e8f0;
  --text-heading: #f1f5f9;
  --muted: #94a3b8;
  --surface: #1e293b;
  --surface-hover: #334155;
  --shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 20px 50px rgba(0, 0, 0, 0.6);
  --accent: #38bdf8;
  --accent-2: #4ade80;
  --accent-light: rgba(56, 189, 248, 0.15);
  --danger: #f87171;
  --danger-light: rgba(248, 113, 113, 0.15);
}
```

### 3. Use Theme Variables
```css
body {
  background: var(--bg);
  color: var(--text);
}

.card {
  background: var(--panel);
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
}

.button {
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  color: white;
}

.button:hover {
  box-shadow: 0 8px 20px rgba(14, 165, 233, 0.3);
}
```

### 4. Style Theme Toggle Button
```css
.theme-toggle {
  width: 60px;
  height: 32px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  cursor: pointer;
  position: relative;
  transition: all 0.3s ease;
}

.theme-toggle::after {
  content: '';
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--accent);
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

[data-theme="dark"] .theme-toggle::after {
  left: 31px;
}
```

---

## Backend Integration for Sorting & Searching

### Query Parameters Format
```javascript
const q = new URLSearchParams({
  page: '1',
  limit: '50',
  search: 'search term',      // Optional: text search
  sort: 'createdAt',          // Sort field
  order: 'DESC',              // ASC or DESC
  status: 'Active',           // Optional: status filter
  priority: 'High'            // Optional: priority filter
});

const url = `/api/endpoint?${q}`;
```

### Example: Users Search with Sorting
```javascript
async function loadUsers() {
  const q = new URLSearchParams({ 
    page: '1', 
    limit: '50',
    sort: document.getElementById('userSortField').value,
    order: document.getElementById('userSortOrder').value
  });
  const search = document.getElementById('userSearch').value.trim();
  if (search) q.set('search', search);
  
  const data = await api(`/api/users?${q}`);
  // Handle data...
}
```

### Example: Tasks with Multi-Filter Sorting
```javascript
async function loadTasks() {
  const q = new URLSearchParams({ 
    page: '1', 
    limit: '100',
    sort: document.getElementById('taskSortField').value,
    order: document.getElementById('taskSortOrder').value
  });
  
  const search = document.getElementById('taskSearch').value.trim();
  const status = document.getElementById('taskStatusFilter').value;
  const priority = document.getElementById('taskPriorityFilter').value;
  
  if (search) q.set('search', search);
  if (status) q.set('status', status);
  if (priority) q.set('priority', priority);
  
  const data = await api(`/api/tasks?${q}`);
  // Handle data...
}
```

---

## Action Buttons Implementation

### Edit Button
```html
<button class="button ghost small-btn" onclick="editUser('${u.id}')">Edit</button>

<script>
function editUser(id) {
  window.location.href = `/user-edit.html?id=${encodeURIComponent(id)}`;
}
</script>
```

### Delete Button
```html
<button class="button danger small-btn" onclick="deleteUser('${u.id}')">Delete</button>

<script>
async function deleteUser(id) {
  if (!confirm('Are you sure you want to delete this user?')) return;
  
  try {
    await api(`/api/users/${id}`, { method: 'DELETE' });
    showToast('User deleted successfully');
    loadUsers();
  } catch (error) {
    showToast(error.message, true);
  }
}
</script>
```

### Refresh Button
```html
<button class="button ghost icon-button" id="refreshUsers" type="button">
  <svg viewBox="0 0 24 24"><path d="M17.65 6.35A7.95 7.95 0 0 0 12 4V1L7 6l5 5V7a5 5 0 1 1-4.9 6.1H5.02A7 7 0 1 0 17.65 6.35Z"/></svg>
  Refresh
</button>

<script>
document.getElementById('refreshUsers').addEventListener('click', loadUsers);
</script>
```

---

## Sorting Dropdown Setup

### HTML Structure
```html
<select id="userSortField" class="compact">
  <option value="createdAt">Sort by Created</option>
  <option value="firstName">Sort by Name</option>
  <option value="email">Sort by Email</option>
</select>

<select id="userSortOrder" class="compact">
  <option value="DESC">Newest First</option>
  <option value="ASC">Oldest First</option>
</select>
```

### Event Listeners
```javascript
document.getElementById('userSortField').addEventListener('change', loadUsers);
document.getElementById('userSortOrder').addEventListener('change', loadUsers);
```

---

## Toast Notifications

### Show Toast
```javascript
const showToast = (message, isError = false) => {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.style.background = isError ? 'var(--danger-light)' : 'var(--accent-light)';
  toast.style.color = isError ? 'var(--danger)' : 'var(--accent)';
  toast.style.border = `1px solid ${isError ? 'var(--danger)' : 'var(--accent)'}`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
};

// Usage
showToast('Success message');
showToast('Error message', true);
```

---

## Color Variables Reference

### Light Theme
| Variable | Value | Usage |
|----------|-------|-------|
| `--bg` | #f8fafc | Main background |
| `--text` | #0f172a | Body text |
| `--text-heading` | #020617 | Headings |
| `--muted` | #475569 | Secondary text |
| `--surface` | #ffffff | Cards/panels |
| `--surface-hover` | #f1f5f9 | Hover states |
| `--accent` | #0ea5e9 | Primary accent |
| `--accent-2` | #22c55e | Secondary accent |
| `--danger` | #ef4444 | Danger/delete |

### Dark Theme
| Variable | Value | Usage |
|----------|-------|-------|
| `--bg` | #0a0e1a | Main background |
| `--text` | #e2e8f0 | Body text |
| `--text-heading` | #f1f5f9 | Headings |
| `--muted` | #94a3b8 | Secondary text |
| `--surface` | #1e293b | Cards/panels |
| `--surface-hover` | #334155 | Hover states |
| `--accent` | #38bdf8 | Primary accent |
| `--accent-2` | #4ade80 | Secondary accent |
| `--danger` | #f87171 | Danger/delete |

---

## Common Patterns

### Button Styling
```css
.button {
  border: none;
  border-radius: 10px;
  padding: 10px 18px;
  cursor: pointer;
  font-weight: 700;
  color: white;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  transition: all 0.2s ease;
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(14, 165, 233, 0.3);
}
```

### Form Input Styling
```css
input, select, textarea {
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 10px 14px;
  background: var(--surface);
  color: var(--text);
  transition: all 0.2s ease;
}

input:focus, select:focus, textarea:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-light);
}
```

### Card Styling
```css
.card {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: var(--shadow);
  backdrop-filter: blur(20px);
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  border-color: var(--accent);
}
```

---

## Troubleshooting

### Theme not persisting
- Check that localStorage is enabled in browser
- Verify `localStorage.setItem('tasknest_theme', value)` is called
- Clear browser cache if needed

### Colors look wrong in one theme
- Ensure both `[data-theme="light"]` and `[data-theme="dark"]` define all color variables
- Check for typos in variable names
- Verify color values are valid hex or rgba

### Animation too slow/fast
- Modify `transition: all 0.3s ease;` duration
- Change `0.3s` to desired duration (e.g., `0.2s`, `0.5s`)

### Theme toggle button not visible
- Verify `z-index` is high enough (should be 10)
- Check that `position: fixed` is set
- Ensure `top` and `right` values are appropriate

---

## Performance Tips

1. **Minimize redraws**: Use CSS variables for theme changes instead of rebuilding DOM
2. **Debounce search**: Add small delay before calling API on search input
3. **Lazy load**: Load images and heavy content on demand
4. **CSS optimization**: Minify CSS in production
5. **Caching**: Cache search results when possible

---

## Accessibility

- All buttons have proper labels
- Color contrast meets WCAG AA standards
- Focus states are clearly visible
- Semantic HTML is used throughout
- ARIA labels where appropriate

---

This guide should help maintain and extend the theme system for future updates!
