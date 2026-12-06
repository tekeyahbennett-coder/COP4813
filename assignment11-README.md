# Assignment 11 – Dynamic Objects: ERAU MSSE Course Advisor

A class advising tool for Embry-Riddle Aeronautical University's M.S. in Software Engineering (Daytona Beach, current catalog). Students check off completed courses, see which courses they can take, and build a semester plan to 30 credits.

## Requirements shown
1. **JSON data** – all courses, offering details, prerequisites, groups, notes and status labels are stored in `msse-courses.json`, which the page loads with `fetch()` at startup.
2. **Dynamically created elements** – every course card, requirement group, filter chip, plan row and details window is built in JavaScript from the JSON.
3. **Events on dynamic elements** – checkboxes, plan dropdowns, Details buttons, filter chips and remove buttons are created in code and respond to user actions.

## Modifications
- Different program: Embry-Riddle's graduate M.S. in Software Engineering
- My own JSON structure with AND/OR prerequisite trees, pick-one groups and credit-count groups
- Admission background acts as a prerequisite for every graduate course, including an OR area (operating systems or computer architecture)
- Capstone vs. thesis choice disables the other options and changes the elective credits needed (9 or 6)
- Switch to enforce the catalog's suggested course order as extra prerequisites
- Offering data in the JSON for every course: campus, weekly class hours and suggested year/semester from the catalog plan of study (ERAU does not publish which semesters graduate courses run, so that field is marked as not published)
- "View this course's JSON data" panel in each Details window, plus a link to the full data file
- Drag and drop: drag a course card onto a semester; semesters that meet the prerequisites light up, invalid drops are refused with the reason, and planned courses can be dragged between semesters
- Semester planner: courses planned earlier count toward later prerequisites; rule breaks are flagged
- Auto-fill for required core courses following the catalog's fall/spring plan
- Progress strip and clickable "Still needed" list
- Notes on overlapping courses (e.g. SYSE 625 and SFTW 525)
- Dynamic help built from the JSON status list, plus search and topic filters
- Details window per course with links to the catalog course listings
- Start-semester choice (fall or spring only) and progress saved in the browser

Source: [ERAU catalog – M.S. in Software Engineering](https://catalog.erau.edu/programs/graduate/masters/software-engineering/). Unofficial planning tool.
