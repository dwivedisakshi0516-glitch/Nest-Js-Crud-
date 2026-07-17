# TaskNest UI Testing Guide

## Overview
Comprehensive testing guide for Tasks, Projects, and Teams CRUD operations and filtering functionality.

## Test Environment
- Browser: Chrome/Edge (Latest)
- Mode: Light/Dark theme (both)
- Network: Normal speed + Slow 3G simulation
- Viewport: Desktop (1920x1080), Tablet (768x1024), Mobile (375x667)

---

## TASKS SECTION TESTING

### 1. Create Task
**Test Case: TC_TASK_CREATE_001**
- [ ] Click "+ Add Task" button
- [ ] Modal opens with "CREATE TASK" title
- [ ] Fill in required fields:
  - [ ] Task Title: "Build API endpoint"
  - [ ] Assigned To: "John Doe"
  - [ ] Priority: "High"
  - [ ] Status: "In Progress"
  - [ ] Project: "Backend Service"
- [ ] Optional fields:
  - [ ] Assigned By: "Jane Smith"
  - [ ] Description: "Create REST API for user authentication"
- [ ] Click "Save Task" button
- [ ] Toast notification: "Task created successfully"
- [ ] New task appears in table
- [ ] Summary chips update with new count

**Expected Results:**
- Task displays in table with correct data
- Inline filtering still works
- Summary shows +1 total count

### 2. Read/List Tasks
**Test Case: TC_TASK_READ_001**
- [ ] Navigate to Tasks section
- [ ] Table loads with all tasks
- [ ] Each row shows: Title, Assigned To, Priority, Status, Project
- [ ] Status badges have correct colors:
  - [ ] Completed = Green
  - [ ] In Progress = Blue
  - [ ] Blocked = Red
  - [ ] Pending = Gray
- [ ] Priority badges have correct colors:
  - [ ] Critical = Red
  - [ ] High = Orange
  - [ ] Medium = Yellow
  - [ ] Low = Green

**Expected Results:**
- All tasks display correctly
- Color coding matches specification
- No data formatting errors

### 3. Update Task
**Test Case: TC_TASK_UPDATE_001**
- [ ] Click edit (pencil) icon on any task
- [ ] Modal opens with "EDIT TASK" title
- [ ] Form pre-fills with existing task data
- [ ] Change fields:
  - [ ] Priority: Change from "Medium" to "Critical"
  - [ ] Status: Change from "Pending" to "In Progress"
  - [ ] Assigned To: Update name
- [ ] Click "Save Task"
- [ ] Toast notification: "Task updated successfully"
- [ ] Table reflects changes immediately

**Expected Results:**
- Modal shows correct edit mode
- All fields pre-populated correctly
- Changes save and display in real-time
- No stale data remains

### 4. Delete Task
**Test Case: TC_TASK_DELETE_001**
- [ ] Click delete (trash) icon on any task
- [ ] Delete confirmation modal appears
- [ ] Shows task name in message
- [ ] Click "Delete Permanently" button
- [ ] Toast notification: "Task deleted successfully"
- [ ] Task disappears from table
- [ ] Summary count decreases

**Expected Results:**
- Confirmation modal shows correct task
- Task removed from UI immediately
- Summary stats update correctly

### 5. Search/Filter Tasks
**Test Case: TC_TASK_FILTER_SEARCH_001**
- [ ] Type in search box: "api"
- [ ] Table filters instantly (no API call)
- [ ] Shows only tasks with "api" in title, assignee, or project
- [ ] Clear search: removes filter

**Test Case: TC_TASK_FILTER_STATUS_001**
- [ ] Select Status: "Completed"
- [ ] Shows only completed tasks
- [ ] Select Status: "In Progress"
- [ ] Shows only in-progress tasks
- [ ] Clear filter (select "All Status")
- [ ] Shows all tasks again

**Test Case: TC_TASK_FILTER_PRIORITY_001**
- [ ] Select Priority: "Critical"
- [ ] Shows only critical priority tasks
- [ ] Select Priority: "High"
- [ ] Shows only high priority tasks
- [ ] Multiple filters combined work correctly

**Test Case: TC_TASK_FILTER_SORT_001**
- [ ] Sort by "Created": oldest/newest
- [ ] Sort by "Title": A-Z order
- [ ] Sort by "Priority": critical to low
- [ ] Order: DESC (newest first) / ASC (oldest first)

**Expected Results:**
- Filters apply instantly
- Real-time filtering works
- Multiple filters combine with AND logic
- Sorting fetches fresh data from API
- Summary always shows total (not filtered count)

---

## PROJECTS SECTION TESTING

### 1. Create Project
**Test Case: TC_PROJECT_CREATE_001**
- [ ] Click "+ Add Project" button
- [ ] Modal opens with "CREATE PROJECT" title
- [ ] Fill required fields:
  - [ ] Project Name: "Mobile App v2"
  - [ ] Priority: "High"
  - [ ] Status: "Active"
- [ ] Fill optional fields:
  - [ ] Team: "Mobile Team"
  - [ ] Created By: "Alice"
  - [ ] Deadline: "2024-12-31"
  - [ ] Description: "Mobile application redesign"
- [ ] Click "Save Project"
- [ ] Toast: "Project created successfully"
- [ ] New project appears in table with progress bar

**Expected Results:**
- Project created with all fields
- Progress bar initializes (0% or API default)
- Status badge displays correctly
- Summary count increases

### 2. Read Projects
**Test Case: TC_PROJECT_READ_001**
- [ ] Navigate to Projects section
- [ ] All projects load in table
- [ ] Columns display: Name, Team, Progress (with bar), Priority, Status, Created By
- [ ] Progress bar visual represents percentage
- [ ] Status badges have correct colors:
  - [ ] Active = Blue
  - [ ] Completed = Green
  - [ ] On Hold = Orange
  - [ ] Planning = Purple

**Expected Results:**
- All project data displays
- Progress bars render correctly
- No truncation issues

### 3. Update Project
**Test Case: TC_PROJECT_UPDATE_001**
- [ ] Click edit icon on any project
- [ ] Modal opens with "EDIT PROJECT" title
- [ ] Form pre-fills with project data
- [ ] Change Status from "Active" to "On Hold"
- [ ] Update Team name
- [ ] Click "Save Project"
- [ ] Changes reflect in table immediately

**Expected Results:**
- Edit mode works correctly
- Pre-filled data is accurate
- Status badge updates in real-time

### 4. Delete Project
**Test Case: TC_PROJECT_DELETE_001**
- [ ] Click delete icon on any project
- [ ] Confirmation modal appears
- [ ] Click "Delete Permanently"
- [ ] Project removed from table
- [ ] Summary updates

**Expected Results:**
- Project deleted from UI
- Summary statistics updated

### 5. Search/Filter Projects
**Test Case: TC_PROJECT_FILTER_SEARCH_001**
- [ ] Type "mobile" in search
- [ ] Filters by project name, team, or creator

**Test Case: TC_PROJECT_FILTER_STATUS_001**
- [ ] Filter by Status: "Active"
- [ ] Filter by Status: "Completed"
- [ ] Shows correct projects

**Test Case: TC_PROJECT_FILTER_SORT_001**
- [ ] Sort by Name A-Z
- [ ] Sort by Created date
- [ ] Order ascending/descending

**Expected Results:**
- Search filters instantly
- Status filters work correctly
- Sorting with pagination (if applicable)

---

## TEAMS SECTION TESTING

### 1. Create Team
**Test Case: TC_TEAM_CREATE_001**
- [ ] Click "+ Add Team" button
- [ ] Modal opens with "CREATE TEAM" title
- [ ] Fill required fields:
  - [ ] Team Name: "DevOps Team"
- [ ] Fill optional fields:
  - [ ] Manager: "Bob Johnson"
  - [ ] Member Count: "8"
  - [ ] Status: "Healthy"
  - [ ] Description: "Infrastructure and deployment"
- [ ] Click "Save Team"
- [ ] Toast: "Team created successfully"
- [ ] New team appears in table

**Expected Results:**
- Team created with correct data
- Member count badge displays
- Status shows correctly

### 2. Read Teams
**Test Case: TC_TEAM_READ_001**
- [ ] Navigate to Teams section
- [ ] All teams load
- [ ] Columns: Team Name, Manager, Members, Status, Created, Actions
- [ ] Status badges colors:
  - [ ] Healthy = Green
  - [ ] Busy = Orange
  - [ ] Stable = Blue
  - [ ] Archived = Gray

**Expected Results:**
- All team data displays correctly
- Date formatting is consistent

### 3. Update Team
**Test Case: TC_TEAM_UPDATE_001**
- [ ] Click edit icon on any team
- [ ] Modal opens with "EDIT TEAM" title
- [ ] Pre-filled data matches
- [ ] Change Member Count
- [ ] Change Status to "Busy"
- [ ] Click "Save Team"
- [ ] Changes appear in table

**Expected Results:**
- Edit mode works
- Pre-filled data accurate
- Real-time updates in table

### 4. Delete Team
**Test Case: TC_TEAM_DELETE_001**
- [ ] Click delete icon
- [ ] Confirmation modal shows team name
- [ ] Click "Delete Permanently"
- [ ] Team removed from table

**Expected Results:**
- Team deleted successfully
- UI updates immediately

### 5. Search/Filter Teams
**Test Case: TC_TEAM_FILTER_SEARCH_001**
- [ ] Search by team name or manager name

**Test Case: TC_TEAM_FILTER_STATUS_001**
- [ ] Filter by Status: "Healthy"
- [ ] Filter by Status: "Busy"

**Expected Results:**
- Instant filtering works
- Multiple filters combine correctly

---

## CROSS-SECTION TESTING

### Modal Behavior
**Test Case: TC_MODAL_BEHAVIOR_001**
- [ ] Open create modal
- [ ] Click overlay (outside modal)
- [ ] Modal closes without saving
- [ ] Click Cancel button
- [ ] Modal closes without saving
- [ ] Press Escape key (if implemented)
- [ ] Modal closes

**Expected Results:**
- Multiple close methods work
- No data saved on cancel
- Form state doesn't persist

### Form Validation
**Test Case: TC_FORM_VALIDATION_001**
- [ ] Try submit empty required fields
- [ ] Browser validation prevents submission
- [ ] Error states visible
- [ ] Fill all required fields
- [ ] Submission succeeds

**Expected Results:**
- Required fields enforced
- Validation prevents invalid data
- User feedback is clear

### Inline Filtering Performance
**Test Case: TC_FILTERING_PERFORMANCE_001**
- [ ] Type quickly in search box
- [ ] No lag or delays
- [ ] Filtering keeps up with input
- [ ] Results update instantly

**Expected Results:**
- Real-time filtering is smooth
- No performance degradation

### Responsive Design
**Test Case: TC_RESPONSIVE_DESIGN_001**
- [ ] Desktop (1920x1080): All columns visible
- [ ] Tablet (768x1024): Table scrollable, layout adapts
- [ ] Mobile (375x667): Single column or horizontal scroll

**Expected Results:**
- Layout adapts to screen size
- Functionality preserved
- No broken elements

---

## THEME TESTING

### Dark Mode
**Test Case: TC_THEME_DARK_001**
- [ ] Toggle dark mode
- [ ] All tables display correctly
- [ ] Text is readable
- [ ] Badge colors are visible
- [ ] Buttons are clickable
- [ ] Modal displays correctly

**Expected Results:**
- Dark theme applied
- All elements visible
- No contrast issues

### Light Mode
**Test Case: TC_THEME_LIGHT_001**
- [ ] Toggle light mode
- [ ] All UI elements visible
- [ ] Consistent appearance

**Expected Results:**
- Light theme applied correctly
- Professional appearance

---

## ERROR HANDLING

### Network Errors
**Test Case: TC_ERROR_NETWORK_001**
- [ ] Simulate offline mode
- [ ] Try to create task
- [ ] Error toast appears
- [ ] User can retry

**Expected Results:**
- User receives clear error message
- Can attempt recovery

### Validation Errors
**Test Case: TC_ERROR_VALIDATION_001**
- [ ] Submit invalid data
- [ ] API rejects it
- [ ] Error message displays
- [ ] Form remains open for correction

**Expected Results:**
- Clear error messaging
- Form doesn't close on error
- User can fix and retry

---

## TESTING CHECKLIST

### All CRUD Operations
- [ ] Create: Tasks, Projects, Teams
- [ ] Read: All data loads correctly
- [ ] Update: All changes persist
- [ ] Delete: Confirmations work, data removed

### Filtering & Search
- [ ] Text search works instantly
- [ ] Status filters work correctly
- [ ] Multiple filters combine
- [ ] Sorting triggers API calls
- [ ] Results update in real-time

### UI/UX
- [ ] Modals open/close properly
- [ ] Forms validate input
- [ ] Toast notifications appear
- [ ] Color coding is correct
- [ ] Tables display properly

### Performance
- [ ] Inline filtering is smooth
- [ ] No lag on interactions
- [ ] API calls are reasonable
- [ ] UI responds quickly

### Responsiveness
- [ ] Desktop layout optimal
- [ ] Tablet layout functional
- [ ] Mobile layout usable
- [ ] All features work on all sizes

### Themes
- [ ] Light mode works
- [ ] Dark mode works
- [ ] Theme persists
- [ ] All elements themed

### Error Handling
- [ ] Network errors handled
- [ ] Validation errors shown
- [ ] User can retry
- [ ] Clear error messages

---

## KNOWN ISSUES / LIMITATIONS

None currently identified. All features working as designed.

---

## BROWSER COMPATIBILITY

- [ ] Chrome 120+
- [ ] Firefox 121+
- [ ] Safari 17+
- [ ] Edge 120+

---

## TEST RESULTS SUMMARY

**Date:** ___________
**Tester:** ___________
**Environment:** ___________

**Total Test Cases:** 30+
**Passed:** ___________
**Failed:** ___________
**Skipped:** ___________

**Notes:**
_____________________________________________________________________
_____________________________________________________________________

---

## SIGN-OFF

Tested by: __________________ Date: __________
Approved by: ________________ Date: __________
