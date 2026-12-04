> **Superseded (December 4, 2026):** School Help now uses separate subject, grade, course, unit, lesson, and homework screens. See [school-help-navigation-20261204.md](./school-help-navigation-20261204.md) for the current experience. The material below documents the earlier all-in-one preview design.

# GAHN AI School Help focused frontend preview (December 2026)

## Product scope
- **School Help** is the only publicly clickable subject area. Badge: Live Preview (UI only).
- **Career Skills** remains visible as Coming Soon; there is no clickable lesson card.
- Brain Development, General Knowledge, and Book Intelligence are hidden from homepage/dashboard. Their existing curriculum source and user data were *not deleted*.
- Both public and signed-in users can open `/school-help` from homepage/dashboard. The older world directory redirects `/learn/school-help` there.

## Frontend-only behavior
- Four goals: Tonight's Homework, Quiz / Test Prep, Class Notes, Project / Essay Rubric.
- Paper: a non-scannable QR-shaped modal preview; phone transfer/camera are **not implemented**.
- Chromebook: local drag/drop or file selection for PDF/JPG/PNG/WEBP, a pasted-text field, and Ctrl+V image capture into local component state. No file uploads, database writes, or processing requests.
- Topic: editable text field with optional preloaded curriculum lesson selection.
- Lesson-plan preview shows the selected grade, subject, goal, topic, and material source; it is **not AI-generated or saved**.
- Example curriculum is for grades 6–12, with Math, English, History and Science. Each subject includes four units in each middle/high-school band and four clickable topics per unit.
- All topics show **0% Mastered** mock progress; selecting a topic shows a four-stage roadmap and nonfunctional Magic Canvas placeholder.

## Test checklist
1. Visit `/` unauthenticated. Exactly two subject area cards should appear: School Help / Live Preview (clickable) and Career Skills / Coming Soon (nonclickable).
2. Click School Help. Open `/school-help` without any login. Switch among all 12 subject cards. Ensure four unit cards and clickable topics appear for each. No grade selector should appear.
3. Open every unit and select a lesson. Check its subject, unit and topic appear in the static preview panel, alongside 0% Mastered, roadmap, Magic Canvas notice.
4. Select each goal and input mode. QR preview must state that it is **not scannable**.
5. Choose a PDF/image and paste text or image into the Chromebook form; check only local confirmation is shown. Refresh to confirm nothing persisted. Reject unsupported types and files over 20 MB.
6. Choose a goal, select a lesson and click Preview Lesson Plan; verify the selection summary.
7. Sign in and open dashboard; verify the same two cards and the School Help link. Career is not clickable.
8. Confirm no new calls to AI, upload APIs, or Supabase are made by the preview component.
9. Check mobile layout and keyboard access to tabs, buttons, modal and curriculum.

**Note:** The badge "Live Preview" refers to a working frontend preview—not a live tutor or production document sync.
