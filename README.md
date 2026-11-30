# 🎓 S&AI Project Portfolio (10/10 Evaluation Compliance Guide)

This portfolio has been structured to strictly satisfy the **S&AI Project Portfolio Guidelines** (Total: 10 Marks).

---

## 📋 Evaluation Checklist & Section Requirements

| Section | Marks | Criteria for Full Marks | What to Edit in `portfolio-data.js` |
| :--- | :---: | :--- | :--- |
| **1. About Me** | **1.0** | Concise 3–5 sentences detailing degree, current academic year, technical focus areas, and career objectives/target roles. *No generic descriptions.* | `aboutMe.fullName`, `aboutMe.academicTitle`, `aboutMe.targetRole`, `aboutMe.bioParagraph` |
| **2. Skills** | **1.5** | Categorized technical skills (languages, frameworks, tools). **Crucial:** Every skill must link directly to relevant project code or PRs. | `skillsCategories[].skills[].appliedInTitle`, `skillsCategories[].skills[].appliedInUrl` |
| **3. S&AI Contributions** | **3.0** | Name of your `S&AI-Projects` repo + direct hyperlinks to all submitted PRs. Each entry specifies **Task ID**, **Code Modifications**, and **Technical Rationale**. | `saiContributions.repositoryName`, `saiContributions.repositoryUrl`, `saiContributions.pullRequests[]` |
| **4. Projects** | **2.5** | Detailed overviews of at least 2 technical projects. Covers **Problem Statement**, **Solution Architecture**, **Tech Stack**, **Individual Contribution**, and **Repository Link with Documentation**. | `projects[].problemStatement`, `projects[].solutionArchitecture`, `projects[].individualContribution`, `projects[].repoUrl` |
| **5. Education & Achievements** | **1.0** | Academic background (degree, institution, expected graduation date) + verified accomplishments (competitions, certifications, hackathons) with **completion dates and verification proof links**. | `educationAndAchievements.education[]`, `educationAndAchievements.achievements[].verificationUrl` |
| **6. Contact** | **1.0** | Functional links to professional Email, LinkedIn, and GitHub profile. **Crucial:** GitHub handle must match the account used for course PR submissions! | `contact.email`, `contact.githubHandle`, `contact.githubUrl`, `contact.linkedinUrl` |

---

## 🎨 Design & Palette Refinements
- **Removed Unprofessional Elements**: Removed spell dock, wand cursor sparks, house selectors, and fictional endorsements.
- **Color Palette**: Re-engineered with an executive luxury palette:
  - **Dark Mode**: Deep obsidian slate (`#0a0d14`) with antique champagne gold accents (`#c5a059`).
  - **Light Mode**: Rich archival ivory manuscript (`#f8f6f0`) with deep readable ink text (`#141824`).
  - **Theme Switcher**: Smooth radial ripple wave on toggle.
- **Ambient Celestial Background**: Minimal, non-distracting constellation starfield that connects subtly to mouse movement.

---

## 🚀 How to Run & Verify
Run in your terminal:
```bash
cd ~/Portfolio
python3 -m http.server 8000
```
Open **[http://localhost:8000](http://localhost:8000)** in your browser. Verify all links in an incognito window before submission!
