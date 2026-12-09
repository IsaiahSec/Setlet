# Individual AI Audit Log – Setlet

**Student:** Tugba Agdas  
**Course:** CSCI 6397 – Software Engineering and AI  
**Semester:** Fall 2026  
**Role:** Frontend Developer  
**Workflow:** Cohort A – IDE-Native Agentic Workflow

## 1. Project Overview and AI Tools

Setlet is a web-based study application designed to help students organize their study materials and improve their learning experience. The application allows users to create and manage study sets, browse public study materials, convert notes into flashcards, and review flashcards using spaced repetition.

Throughout the semester, I was mainly responsible for frontend development, including the user interface, user experience, API integration, and frontend testing. I worked with React, Vite, JavaScript, CSS, Vitest, and React Testing Library. My teammate, Isaiah, served as the team lead and was primarily responsible for backend development. We worked together to make sure the frontend and backend were properly integrated.

As part of the Cohort A workflow, I mainly used GitHub Copilot in VS Code to implement features, generate test cases, debug issues, and improve existing code. I also used Gemini to better understand technical problems, improve my prompts, and explore alternative solutions when I encountered difficulties.

Although AI helped me complete many tasks faster, I still needed to review the generated code, make corrections, and verify that the changes met our project requirements.
## 2. Individual Task Log

### 2.1. Login and Signup

- **Task assigned:** Implement login, signup, and authentication-related frontend functionality.
- **What Copilot did:** Helped with API calls, React components, and tests.
- **Where it accelerated work:** Saved time writing repetitive code and test cases.
- **Where it needed correction:** I needed to make sure the authentication logic matched the backend requirements.
- **Verification:** Reviewed the code changes and ran frontend tests.
- **Outcome:** Login and signup functionality was implemented.

### 2.2. MySets and SetEditor

- **Task assigned:** Allow users to create, edit, and delete study sets and manage flashcards.
- **What Copilot did:** Helped implement components, forms, buttons, API calls, and tests.
- **Where it accelerated work:** Made repetitive frontend tasks faster.
- **Where it needed correction:** Some changes required more specific instructions to match the project requirements and UI.
- **Verification:** Reviewed the changes, ran tests, and checked the application manually.
- **Outcome:** Users could create and manage their study sets and flashcards.

### 2.3. Public Sets, Search, and Filters

- **Task assigned:** Implement public study set browsing, search, and filtering.
- **What Copilot did:** Helped create API integration and tests.
- **Where it accelerated work:** Reduced the time spent implementing similar UI components.
- **Where it needed correction:** I needed to check that the frontend matched the backend API requirements.
- **Verification:** Reviewed the code and tested search and filtering behavior.
- **Outcome:** Users could browse and search public study sets.

### 2.4. Card Reordering

- **Task assigned:** Allow users to change the order of flashcards.
- **What Copilot did:** Helped implement reordering logic, API calls, and tests.
- **Where it accelerated work:** Made the frontend implementation faster.
- **Where it failed:** The frontend tests passed, but manual testing produced a "Failed to fetch" error because the required backend endpoint was not yet available.
- **Verification:** Checked the API requirements, reviewed the code, and tested the feature manually.
- **Outcome:** I learned that passing frontend tests does not always mean that backend integration is working.

### 2.5. StudyReview and FlipThrough

- **Task assigned:** Implement and improve study controls and keyboard interactions.
- **What Copilot did:** Helped update study components and test cases.
- **Where it accelerated work:** Helped implement interactions and debug test failures.
- **Where it needed correction:** Some changes affected existing keyboard interactions. I needed to give clearer instructions to keep StudyReview and FlipThrough separate.
- **Verification:** Reviewed the changes, checked keyboard behavior, and ran tests.
- **Outcome:** Improved the study features without combining their separate functionality.

### 2.6. Notes and Derived Flashcards

- **Task assigned:** Allow users to review, edit, discard, and save flashcards generated from notes.
- **What Copilot did:** Helped implement the interface, API integration, and tests.
- **Where it accelerated work:** Helped create the initial implementation faster.
- **Where it needed correction:** I needed to provide more details about duplicate cards, empty results, and saving cards to existing or new sets.
- **Verification:** Reviewed the code, ran tests, and checked the user workflow.
- **Outcome:** Breaking the feature into smaller tasks made the implementation easier.

### 2.7. UI and CSS Improvements

- **Task assigned:** Improve page layouts, buttons, spacing, and overall appearance.
- **What Copilot did:** Helped update CSS and component styling.
- **Where it accelerated work:** Reduced the time spent writing repetitive CSS.
- **Where it needed correction:** Some layouts required additional adjustments to match the expected design.
- **Verification:** Reviewed CSS changes and checked the application in the browser.
- **Outcome:** Improved the overall appearance and consistency of the application.

### 2.8. Merge Conflicts and Integration

- **Task assigned:** Resolve merge conflicts and integrate frontend changes.
- **What Copilot did:** Helped identify conflicts and suggested solutions.
- **Where it accelerated work:** Made it easier to understand conflicting code.
- **Where it needed correction:** I had to make sure existing features, including Notes, History, and Feedback, were not accidentally removed.
- **Verification:** Reviewed Git diffs, checked conflicting files, and ran frontend tests.
- **Outcome:** I learned not to accept AI-generated changes without reviewing them.

## 3. Testing and Verification

My general process for verifying AI-generated code was:

1. Read the GitHub issue and requirements.
2. Review the generated code and Git diffs.
3. Run frontend tests.
4. Test the application manually in the browser.
5. Make corrections and run the tests again.

I used Vitest, React Testing Library, and GitHub Actions for testing and verification.

Some commands I used were:

- `npx vitest run`
- `npm run build`
- `npm run lint`
- `git diff`
- `git status`

During the later stages of development, the frontend test count increased from 116 to 134.

During deployment, our team also needed to consider frontend and backend communication, including CORS configuration. This showed me why manual testing was important in addition to automated testing.

## 4. Patterns I Observed

AI was most helpful when writing repetitive code, creating tests, improving CSS, and debugging errors.

However, it sometimes lacked project context, overlooked backend dependencies, or needed more detailed instructions to handle edge cases.

I also experienced review fatigue when checking large amounts of generated code. AI usage limits sometimes slowed down my work.

## 5. Lessons Learned and Future Improvements

One of the biggest lessons I learned was that passing tests does not always mean that the application works correctly.

In future projects, I would:

- Write clearer prompts and acceptance criteria.
- Ask AI to read the architecture documentation and related GitHub issues.
- Break larger tasks into smaller steps.
- Review code changes more frequently.
- Perform more integration and manual testing.
- Maintain an audit log throughout development.

Overall, AI helped me work faster, but I still needed to understand, review, and test the generated code. I learned that AI is a useful development tool, but the developer is still responsible for the final result.

---


**Tugba Agdas**  
University of Central Arkansas  
Fall 2026
