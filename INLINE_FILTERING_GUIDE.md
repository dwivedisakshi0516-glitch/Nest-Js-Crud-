# Inline Filtering & Searching Guide

## Overview
The TaskNest dashboard now features **real-time inline filtering** across Tasks, Projects, and Teams pages. Users can instantly see filtered results as they type or select filters, without needing to click a refresh button.

## How It Works

### Architecture
The filtering system uses a **two-layer approach**:

1. **Backend Sorting** - When sort field or sort order changes, it fetches fresh data from the API
2. **Frontend Filtering** - When search or status/priority filters change, it instantly filters the already-loaded data

This approach provides:
- ⚡ **Instant feedback** for search and basic filters
- 🔄 **Fresh data** when sorting changes
- 📱 **Better performance** on slower networks
- 💾 **No unnecessary API calls** for instant filters

### Filter Types

#### Tasks Page
```
Search Box → Filters: title, assignedTo, projectName (case-insensitive)
Status Filter → Live filter by Pending, In Progress, Review, Blocked, Completed
Priority Filter → Live filter by Low, Medium, High, Critical
Sort Field → Changes: Backend API call (createdAt, title, priority)
Sort Order → Changes: Backend API call (DESC/ASC)
```

#### Projects Page
```
Search Box → Filters: name, teamName, createdBy (case-insensitive)
Status Filter → Live filter by Planning, Active, On Hold, Completed, Archived
Sort Field → Changes: Backend API call (createdAt, name, priority)
Sort Order → Changes: Backend API call (DESC/ASC)
```

#### Teams Page
```
Search Box → Filters: teamName, managerName (case-insensitive)
Status Filter → Live filter by Healthy, Busy, Stable, Archived
Sort Field → Changes: Backend API call (createdAt, teamName, status)
Sort Order → Changes: Backend API call (DESC/ASC)
```

## Implementation Details

### Event Listeners

**Inline Filtering (Instant)**
```javascript
// These trigger renderTasks/renderProjects/renderTeams immediately
document.getElementById('taskSearch').addEventListener('input', () => renderTasks());
document.getElementById('taskStatusFilter').addEventListener('change', () => renderTasks());
document.getElementById('taskPriorityFilter').addEventListener('change', () => renderTasks());
```

**Backend Sorting (API Call)**
```javascript
// These trigger loadTasks/loadProjects/loadTeams (makes API call)
document.getElementById('taskSortField').addEventListener('change', loadTasks);
document.getElementById('taskSortOrder').addEventListener('change', loadTasks);
```

**Manual Refresh**
```javascript
// Explicit refresh button
document.getElementById('refreshTasks').addEventListener('click', loadTasks);
```

### Render Functions

Each page has a dedicated render function that:
1. Reads the current filter values from the DOM
2. Filters the in-memory data array
3. Updates the UI without making API calls

Example: `renderTasks()`
```javascript
function renderTasks(tasks = state.tasks) {
  const search = document.getElementById('taskSearch').value.trim().toLowerCase();
  const status = document.getElementById('taskStatusFilter').value;
  const priority = document.getElementById('taskPriorityFilter').value;
  
  let filtered = tasks;
  
  // Apply inline filters
  if (search) {
    filtered = filtered.filter(t => 
      t.title.toLowerCase().includes(search) || 
      (t.assignedTo && t.assignedTo.toLowerCase().includes(search)) ||
      (t.projectName && t.projectName.toLowerCase().includes(search))
    );
  }
  if (status) {
    filtered = filtered.filter(t => t.status === status);
  }
  if (priority) {
    filtered = filtered.filter(t => t.priority === priority);
  }
  
  // Render filtered results to DOM
  document.getElementById('taskBoard').innerHTML = filtered.map(...).join('');
}
```

### Load Functions

Load functions handle:
1. Building query parameters from sort/search values
2. Making API call to fetch fresh data
3. Storing data in `state.tasks/projects/teams`
4. Calling render function to display results

Example: `loadTasks()`
```javascript
async function loadTasks() {
  const q = new URLSearchParams({ 
    page: '1', 
    limit: '100',
    sort: document.getElementById('taskSortField').value,
    order: document.getElementById('taskSortOrder').value
  });
  
  if (search) q.set('search', search);
  if (status) q.set('status', status);
  if (priority) q.set('priority', priority);
  
  const data = await api(`/api/tasks?${q}`);
  state.tasks = data.items || [];
  renderTasks(); // Display the fresh data
}
```

## User Experience Flow

### Scenario 1: Quick Search (Instant)
1. User types in search box: "Payment"
2. Event: `input` → calls `renderTasks()`
3. Result: Filtered to items with "Payment" in title/assignee/project (instant, no loading)

### Scenario 2: Status Filter (Instant)
1. User changes status to "Completed"
2. Event: `change` → calls `renderTasks()`
3. Result: Shows only completed tasks (instant)

### Scenario 3: Sort by Priority (API Call)
1. User changes "Sort Field" to "Priority"
2. Event: `change` → calls `loadTasks()`
3. Result: API fetches fresh sorted data, then renders

### Scenario 4: Refresh Data
1. User clicks refresh button
2. Event: `click` → calls `loadTasks()`
3. Result: Fetches latest data from API, applies all filters

## Performance Characteristics

| Operation | Speed | Network | API Call |
|-----------|-------|---------|----------|
| Type in search | Instant | No | No |
| Change status filter | Instant | No | No |
| Change priority filter | Instant | No | No |
| Change sort field | 50-500ms | Yes | Yes |
| Change sort order | 50-500ms | Yes | Yes |
| Click refresh | 50-500ms | Yes | Yes |

## Filtering Logic

### Case-Insensitive Search
All search operations are case-insensitive and trim whitespace:
```javascript
const search = document.getElementById('taskSearch').value.trim().toLowerCase();
```

### Multi-Field Search
Each page searches relevant fields:
- **Tasks**: title, assignedTo, projectName
- **Projects**: name, teamName, createdBy
- **Teams**: teamName, managerName

### Combined Filters
All active filters are applied (AND logic):
```javascript
if (search) filtered = filtered.filter(...);
if (status) filtered = filtered.filter(...);
if (priority) filtered = filtered.filter(...);
```

## State Management

### state Object
```javascript
const state = { 
  tasks: [],      // All loaded tasks
  projects: [],   // All loaded projects
  teams: [],      // All loaded teams
  deleteState: { type, id, name }  // Delete modal state
};
```

### Data Flow
1. Initial load: API → state.tasks
2. User searches: state.tasks → renderTasks() → filtered display
3. User changes sort: API → state.tasks → renderTasks() → display
4. User refreshes: API → state.tasks → renderTasks() → display

## API Integration

### Query Parameters
All API calls include:
- `page`: Always 1 (frontend pagination not implemented)
- `limit`: 100 items max per request
- `sort`: Field name (createdAt, title, name, priority, status, teamName)
- `order`: ASC or DESC
- `search`: (optional) Search query
- `status`: (optional) Status filter
- `priority`: (optional) Priority filter (tasks only)

### Example URLs
```
GET /api/tasks?page=1&limit=100&sort=createdAt&order=DESC&search=urgent&status=Pending
GET /api/projects?page=1&limit=100&sort=name&order=ASC&status=Active
GET /api/teams?page=1&limit=100&sort=createdAt&order=DESC
```

## Filter UI Layout

All three pages use the same horizontal filter layout:
```
[Search Box ──────] [Status ▼] [Priority ▼] [Sort ▼] [Order ▼] [⟳] [+ Add]
```

- **Search**: Flex-grow, takes available space
- **Dropdowns**: Fixed minimum widths (120-140px)
- **Buttons**: Fixed width
- **Responsive**: Wraps on smaller screens

## Summary Stats

Each page displays live summary chips that update based on all data:
- **Tasks**: Total, In Progress, Blocked, Completed
- **Projects**: Total Projects, Active, Completed
- **Teams**: Total Teams, Total Members, Healthy Teams

These chips show counts from `state` (all loaded data), NOT filtered data.

## Testing Checklist

- [ ] Type in search box → results filter instantly
- [ ] Change status filter → results filter instantly
- [ ] Change priority filter → results filter instantly
- [ ] Change sort field → new data loads from API
- [ ] Change sort order → data re-sorts from API
- [ ] Click refresh → all data reloads
- [ ] Combine multiple filters → AND logic works
- [ ] Search is case-insensitive
- [ ] Clear search → all results show again
- [ ] Mobile: filters wrap correctly
- [ ] Summary chips show correct counts

## Code Files Modified

- `public/dashboard.html` - Main implementation
  - `renderTasks()` - New function
  - `renderProjects()` - New function
  - `renderTeams()` - New function
  - Event listeners updated for inline filtering
  - Load functions updated to call render functions

## Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers
- ✅ No dependencies required (vanilla JavaScript)

## Future Enhancements

Potential improvements:
1. Debounce search for better performance
2. Frontend pagination (infinite scroll/load more)
3. Advanced filter builder UI
4. Search history/suggestions
5. Saved filter presets
6. Export filtered results (CSV/JSON)
7. Bulk actions on filtered results
