# School Help navigation update — December 2026

The School Help frontend now uses **progressive choices** so learners see only what they need at each step.

## Pages
- `/school-help` — 12 photo-backed subject cards, all using the original photo-card design language. No grade selector, Math lesson list, or preview panel here. A separate **Upload Homework** button sits beside the intro.
- `/school-help/[subject]` — pick grade 6–12 after choosing a subject.
- `/school-help/[subject]/grade-[grade]` — show a short list of grade-relevant, photo-backed course cards. Grade choices are examples; real state/school curricula vary.
- `/school-help/[subject]/grade-[grade]/[course]` — units shown as collapsed cards (accordion); expand one to see specific clickable lessons.
- `/school-help/[subject]/grade-[grade]/[course]/lesson/[unit]/[lesson]` — a concise lesson overview describing the planned teaching steps. No fake live lessons, chat messages, saved mastery, or "Lesson Preview Placeholder".
- `/school-help/homework` — moved the existing three-way class material input UI to this standalone page. Its file selection, text paste, mock QR, and lesson-plan preview still run entirely in local browser state.

## Example path
School Help → Science → Grade 9 → High School Biology → "The cell cycle and differentiation" → "Stages of the cell cycle".

High School Biology units include Ecology and natural systems, From cells to organisms, The cell cycle and differentiation, Energy and matter in biological systems, Gene expression and regulation, and Inheritance and evolution. These are example unit titles (some suggested by product planning), not an assertion that every school uses them.

## Old bookmarks
Older `/learn/school-help/...` subject, grade, and homework links redirect into the new School Help navigation. Other unpublished learning areas and backend curriculum data are not deleted.

## QA
1. Open `/school-help`: photo cards with labels; no Math topics or lesson preview panel.
2. Select History → Grade 8: see grade-relevant course choices, then expand a unit to see lessons.
3. Select Science → Grade 9 → High School Biology: see the units listed above; open each unit and choose a lesson.
4. Select other subjects and grades: verify every card leads to a valid, nonempty course, unit and lesson sequence.
5. Use Upload Homework: verify separate URL, QR modal clearly marked mock, file selector and paste work in local state only; no API calls added.
6. Check mobile sizing, keyboard access, accessible link titles, Next build, and production deployment.
