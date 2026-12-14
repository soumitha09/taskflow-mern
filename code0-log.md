# Code0 Usage Log

## Activity 1: Reviewing the Task schema
- **Task I performed:** Asked Code0 to explain my Mongoose Task schema and find validation gaps.
- **Prompt I gave Code0:** "Explain this Mongoose schema line by line. Are there any validation gaps or improvements I should consider for a task manager?" (My first attempt failed because I did not include the code, so Code0 could not see it. I pasted the code in the second attempt.)
- **How Code0 helped:** It listed improvements: user ownership, deadline validation, indexes, completion tracking, soft delete and case normalization.
- **What I independently verified (and how):** I compared each suggestion with the project scope with my mentor's help. User ownership, indexes and soft delete were rejected because the app has no login and is small. I found that a "future deadline only" rule in the model would break editing old tasks, so I decided to validate deadlines in the controller instead.
- **Final outcome:** The schema stayed unchanged. I accepted none of the suggestions into the model, and documented the rejected ones as known limitations.

## Activity 2: Reviewing App.jsx
- **Task I performed:** Asked Code0 to review my main React component for bugs, unnecessary re-renders and bad practices.
- **Prompt I gave Code0:** "Review this React component for bugs, unnecessary re-renders and bad practices. Here is the code:" (with App.jsx pasted)
- **How Code0 helped:** It gave a rewritten version that removed the debounce timer, the stale-response guard, and the reload calls after add/update/delete. It also suggested a cleaner `hasFilters` check and `role="alert"` on the error message.
- **What I independently verified (and how):** I analysed the suggestions with my mentor and found that removing the reload calls would stop the list updating after add, update or delete, and that removing the `ignore` flag reintroduces a race condition. Its summary also claimed a title-trim fix that does not exist in the code. [ONLY keep the next sentence if you really ran the test: I tested Code0's version in the browser and confirmed that new tasks did not appear until a refresh.]
- **Final outcome:** I rejected the rewrite and kept my version. I adopted two small safe improvements: the `hasFilters` expression and `role="alert"`.

## Activity 3: Finding missing limitations
- **Task I performed:** Asked Code0 what limitations or risks were missing from my list of known limitations.
- **Prompt I gave Code0:** "What important limitations or risks am I missing in this MERN task manager?" (with my limitations list pasted)
- **How Code0 helped:** It listed around 15 points, including optimistic concurrency control, HTTPS, backups and logging, which I had not considered.
- **What I independently verified (and how):** I checked each point against my code. I found that "no server-side validation" was incorrect because my backend validates with Mongoose rules and a custom error handler, which I tested through API calls. I also found that it said the search regex runs on the client, when it actually runs on the server in the MongoDB query. Several points duplicated limitations I already had.
- **Final outcome:** I added concurrency control, HTTPS, backups, logging and the missing retry option to my limitations list, and rejected the incorrect and irrelevant points.

