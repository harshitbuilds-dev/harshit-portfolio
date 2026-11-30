/**
 * =======================================================================
 * PROFESSIONAL SOFTWARE ENGINEERING PORTFOLIO DATA
 * Portfolio of Harshit Jha
 * =======================================================================
 */

const PORTFOLIO_DATA = {
  // =====================================================================
  // ABOUT ME
  // =====================================================================
  aboutMe: {
    fullName: "Harshit Jha",
    academicTitle: "B.Tech in Computer Science (AI & ML) • 1st Year",
    targetRole: "Aspiring AI/ML & Open-Source Software Engineer",
    location: "Pune, India (NST ADYPU)",
    avatarUrl: "profile.jpg",

    bioParagraph: "I am a first-year undergraduate pursuing a B.Tech in Computer Science (AI & ML) at Newton School of Technology (ADYPU). My technical focus centers on Applied Artificial Intelligence, Machine Learning algorithms, and modern software engineering. Driven by a passion for open-source development, my immediate next goal is cracking a high-impact internship in Google Summer of Code (GSoC) to build scalable, community-driven systems.",

    quickHighlights: [
      { label: "Degree Program",    value: "B.Tech in CS (AI & ML)",       icon: "fa-graduation-cap" },
      { label: "Academic Standing", value: "1st Year Undergraduate",        icon: "fa-calendar"       },
      { label: "Primary Focus",     value: "Applied AI/ML & Systems Eng.",  icon: "fa-code"           },
      { label: "Next Goal",         value: "Cracking GSoC Internship",      icon: "fa-bullseye"       }
    ]
  },

  // =====================================================================
  // SKILLS
  // =====================================================================
  skillsCategories: [
    {
      categoryName: "Programming Languages",
      icon: "fa-code",
      skills: [
        {
          name: "Python (3.10+)",
          proficiency: "Core Language",
          appliedInTitle: "AI/ML Scripts & Automation Projects",
          appliedInUrl: "https://github.com/harshitbuilds-dev"
        },
        {
          name: "C / C++",
          proficiency: "Foundational",
          appliedInTitle: "DSA & Algorithmic Problem Solving",
          appliedInUrl: "https://github.com/harshitbuilds-dev"
        },
        {
          name: "JavaScript / Web Basics",
          proficiency: "Proficient",
          appliedInTitle: "Interactive Web & UI Components",
          appliedInUrl: "https://github.com/harshitbuilds-dev"
        },
        {
          name: "SQL & Relational DBs",
          proficiency: "Applied",
          appliedInTitle: "Database Design & Queries",
          appliedInUrl: "https://github.com/harshitbuilds-dev"
        }
      ]
    },
    {
      categoryName: "AI / ML & Computational Tools",
      icon: "fa-brain",
      skills: [
        {
          name: "NumPy & Pandas",
          proficiency: "Applied",
          appliedInTitle: "Data Processing & Matrix Operations",
          appliedInUrl: "https://github.com/harshitbuilds-dev"
        },
        {
          name: "Scikit-Learn",
          proficiency: "Foundational",
          appliedInTitle: "Supervised & Unsupervised Models",
          appliedInUrl: "https://github.com/harshitbuilds-dev"
        },
        {
          name: "Jupyter & Colab Workflows",
          proficiency: "Proficient",
          appliedInTitle: "Model Experimentation Notebooks",
          appliedInUrl: "https://github.com/harshitbuilds-dev"
        }
      ]
    },
    {
      categoryName: "Developer Tools & Version Control",
      icon: "fa-terminal",
      skills: [
        {
          name: "Git & GitHub Workflows",
          proficiency: "Core Competency",
          appliedInTitle: "10 merged PRs to S-AI-Projects/first-contributions",
          appliedInUrl: "https://github.com/S-AI-Projects/first-contributions/pulls?q=author%3Aharshitbuilds-dev"
        },
        {
          name: "Linux & Command Line",
          proficiency: "Proficient",
          appliedInTitle: "Shell Scripts & Environment Config",
          appliedInUrl: "https://github.com/harshitbuilds-dev"
        },
        {
          name: "VS Code & Debugging",
          proficiency: "Daily Driver",
          appliedInTitle: "Development & Testing Environments",
          appliedInUrl: "https://github.com/harshitbuilds-dev"
        }
      ]
    }
  ],

  // =====================================================================
  // GITHUB & OPEN-SOURCE CONTRIBUTIONS
  // Real PRs submitted to S-AI-Projects/first-contributions
  // Task IDs: R03-T041 through R03-T049 + Contributors list (PR #71–80)
  // =====================================================================
  githubContributions: {
    repositoryName: "S-AI-Projects/first-contributions",
    repositoryUrl: "https://github.com/S-AI-Projects/first-contributions",
    summaryNote: "10 verified pull requests merged into the official S-AI open-source course repository. Contributions span documentation engineering, automated test suites, and worked Git workflow examples across distinct task IDs.",
    pullRequests: [
      // ---- PR #71 ---- R03-T041
      {
        taskId: "R03-T041 — PR #71",
        prTitle: "docs: add reproducible git rm --cached example",
        prUrl: "https://github.com/S-AI-Projects/first-contributions/pull/71/changes/c5bd7cef3beb6537791987a789dbd1adf0a77c1d",
        status: "Merged",
        date: "21 November 2026",
        codeModifications: "Modified `docs/additional-material/git_workflow_scenarios/removing-a-file.md` — appended a full 'Reproducible Example' section showing: (1) bare origin setup with `git init --bare`, (2) a 3-commit repo (A: create notes.txt, B: append beta, C: add todo.txt) with branch `topic` at B, (3) exact `git rm --cached todo.txt` execution, and (4) 6 state assertions verifying the file leaves the index while remaining on disk. Added `work/R03-T041/check.py` (243 lines) running 2 independent passes with isolated temp directories, `expected_vs_actual.md` (42 check rows all passing), `inputs.json`, and `versions.txt` — 467 lines across 5 files.",
        technicalRationale: "The existing doc only described `git rm --cached` in abstract terms. Without a self-contained, end-to-end reproducible example it was impossible to verify the 6 key facts: (1) file removed from index, (2) file preserved on disk, (3) staged status shows `D  todo.txt` and untracked shows `?? todo.txt`, (4) new commit tree omits the file, (5) remote origin is updated, (6) other branches (topic) remain untouched. The check.py harness runs two independent passes to prove determinism."
      },
      // ---- PR #72 ---- R03-T042
      {
        taskId: "R03-T042 — PR #72",
        prTitle: "docs: teach recovery from squashing commits",
        prUrl: "https://github.com/S-AI-Projects/first-contributions/pull/72/changes/0f3d2ab952d541fe87015a9107377cf77d35b547",
        status: "Merged",
        date: "21 November 2026",
        codeModifications: "Modified `docs/additional-material/git_workflow_scenarios/squashing-commits.md` — appended a 'Recovering from an Accidental or Unwanted Squash' section explaining how `git reflog` + `git reset --hard` restore the pre-squash state. The example uses a 3-commit repo (A: notes.txt 'alpha', B: appended 'beta', C: todo.txt 'one') with `topic` at B, walks through the accidental squash, and shows the exact recovery commands. Added `work/R03-T042/check.py` (259-line automated verifier), `expected_vs_actual.md` (32 check rows), `inputs.json`, and `versions.txt` — 452 lines across 5 files.",
        technicalRationale: "Squashing with `git rebase -i` permanently rewrites history by collapsing commits into one new object. Without an explicit recovery guide using `git reflog`, contributors who accidentally squash the wrong commits or lose commit messages have no documented path to restore the original state. The automated verifier proves the recovery sequence is deterministic and reproducible."
      },
      // ---- PR #73 ---- R03-T043
      {
        taskId: "R03-T043 — PR #73",
        prTitle: "docs: clarify branch and remote behavior when amending a commit",
        prUrl: "https://github.com/S-AI-Projects/first-contributions/pull/73/changes/29179423cc61b81bf5436446e169a0700ae602a8",
        status: "Merged",
        date: "21 November 2026",
        codeModifications: "Modified `docs/additional-material/git_workflow_scenarios/amending-a-commit.md` — appended an 'Example: Branch and Remote Behavior When Amending `topic`' section. Sets up a bare `origin` remote with `git init --bare`, creates a 3-commit history (A: notes.txt, B: amend target, C: extra commit) on branch `main` and `topic` at B, then demonstrates `git commit --amend` on `topic` and shows exactly which refs update (only `topic` tip) vs which remain fixed (`main`, `origin/main`). Added `work/R03-T043/check.py` (252 lines), `expected_vs_actual.md` (40 check rows), `inputs.json`, and `versions.txt` — 445 lines across 5 files.",
        technicalRationale: "Amending rewrites only the tip of the currently checked-out branch — it never touches other local branches or remote tracking refs. This distinction is poorly understood: contributors often believe amending `topic` affects `main` or `origin`. An exact ref-transition walkthrough with automated assertions removes the ambiguity and prevents accidental `--force` pushes that overwrite shared history."
      },
      // ---- PR #74 ---- R03-T044
      {
        taskId: "R03-T044 — PR #74",
        prTitle: "docs: compare global and local git config with reproducible example",
        prUrl: "https://github.com/S-AI-Projects/first-contributions/pull/74/changes/0a2c654ecf1e3b8c38938395bc0dcd334d0b0862",
        status: "Merged",
        date: "21 November 2026",
        codeModifications: "Modified `docs/additional-material/git_workflow_scenarios/configuring-git.md` — appended a 'Comparison: Global Config vs. Local Repository Config' section including a 6-row comparison table (use case, preconditions, storage path `~/.gitconfig` vs `.git/config`, precedence, scope, resulting commit state) and a reproducible example running `git config --global` and `git config --local` on equivalent repos and asserting the difference in commit author metadata and config isolation. Added `work/R03-T044/check.py` (226 lines), `expected_vs_actual.md` (20 check rows), `inputs.json`, and `versions.txt` — 379 lines across 5 files.",
        technicalRationale: "Many contributors set identity only at the `--local` level and are surprised when their commits on other repos carry stale authorship. The comparison table and reproducible example make the precedence chain (`system < global < local`) concrete and testable, preventing misconfigured author metadata that blocks PR merges."
      },
      // ---- PR #75 ---- R03-T045
      {
        taskId: "R03-T045 — PR #75",
        prTitle: "docs: handle path quoting and separator in rebase workflow",
        prUrl: "https://github.com/S-AI-Projects/first-contributions/pull/75/changes",
        status: "Merged",
        date: "21 November 2026",
        codeModifications: "Modified `docs/additional-material/git_workflow_scenarios/rebase-vs-merge.md` — appended a 'Handling Paths with Spaces and Ambiguity in Rebase Workflows' section. Explains (1) shell word-splitting: filenames with spaces like `'release notes.txt'` must be quoted or the shell splits them into separate args causing `fatal: pathspec 'release' did not match any files`; (2) the `--` disambiguation syntax to separate revision from path arguments in commands like `git checkout`. Includes a full reproducible walkthrough with 3-commit repo setup. Added `work/R03-T045/check.py` (225 lines), `expected_vs_actual.md` (32 check rows), `inputs.json`, and `versions.txt` — 399 lines across 5 files.",
        technicalRationale: "Path quoting failures are a silent, platform-specific footgun: on Windows, paths with spaces fail without quotes; on Unix, the `--` separator is required when filenames could be confused with branch names. Without documented examples and automated checks, contributors on different OSes get non-reproducible errors that are difficult to diagnose from the error message alone."
      },
      // ---- PR #76 ---- R03-T046
      {
        taskId: "R03-T046 — PR #76",
        prTitle: "docs: explain failure diagnosis and correction for git reset",
        prUrl: "https://github.com/S-AI-Projects/first-contributions/pull/76/changes",
        status: "Merged",
        date: "21 November 2026",
        codeModifications: "Modified `docs/additional-material/git_workflow_scenarios/resetting-a-commit.md` — appended a 'Troubleshooting: `git reset` fails with invalid or unknown commit hash' section. Documents the exact error: `fatal: ambiguous argument 'badc0de': unknown revision or path not in the working tree` (exit code 128), explains that Git leaves HEAD, index, and working directory completely untouched on failure, and provides the smallest correction: use `git log --oneline` to find a valid 7-character hash then re-run. Added `work/R03-T046/check.py` (208 lines), `expected_vs_actual.md` (28 check rows), `inputs.json`, and `versions.txt` — 287 lines across 5 files.",
        technicalRationale: "Running `git reset <invalid-hash>` exits with code 128 and prints an ambiguous error message that conflates revision names with file paths. Without explicit documentation of this error class and its correction, contributors waste time debugging what is a simple hash typo. Documenting that the repo state is fully preserved on failure removes the false fear that the command left the repo in a broken state."
      },
      // ---- PR #77 ---- R03-T047
      {
        taskId: "R03-T047 — PR #77",
        prTitle: "docs: state prerequisites and minimal setup for git reset",
        prUrl: "https://github.com/S-AI-Projects/first-contributions/pull/77/changes",
        status: "Merged",
        date: "21 November 2026",
        codeModifications: "Modified `docs/additional-material/git_workflow_scenarios/resetting-a-commit.md` — appended 'Preconditions and Minimal Setup for `git reset`' with a 5-row precondition checklist table covering: (1) initialized repo with ≥1 commit (`git rev-parse --is-inside-work-tree`), (2) active branch awareness (`git branch --show-current`), (3) staging/working-tree state (`git status`), (4) valid target commit (`git log --oneline`), (5) local identity configured (`git config --local user.name`). Followed by a minimal reproducible setup and state-transition walkthrough. Added `work/R03-T047/check.py` (216 lines), `expected_vs_actual.md` (28 check rows), `inputs.json`, and `versions.txt` — 374 lines across 5 files.",
        technicalRationale: "Without a defined and verified starting state, automated verifiers produce non-deterministic results across machines. The 5-precondition checklist forces contributors to audit their repo state before resetting, eliminating the most common class of `git reset` bugs: running against the wrong branch or without a clean working tree."
      },
      // ---- PR #78 ---- R03-T048
      {
        taskId: "R03-T048 — PR #78",
        prTitle: "docs: add automated guide test for undoing a commit",
        prUrl: "https://github.com/S-AI-Projects/first-contributions/pull/78/changes",
        status: "Merged",
        date: "21 November 2026",
        codeModifications: "Modified `docs/additional-material/git_workflow_scenarios/undoing-a-commit.md` — appended 'Checking the Undoing Commits Commands (Automated Guide Test)' describing the new test suite at `tests/guides/test_undoing_a_commit.py` and showing how to run it (`python3 tests/guides/test_undoing_a_commit.py`). Created `tests/guides/test_undoing_a_commit.py` (190 lines, 4 test cases): (1) unstaging verifies `git reset <file>` removes file from index while preserving other staged changes, (2) hard-reset verifies `git reset --hard HEAD~1` rolls back branch pointer and discards working-tree changes, (3) branch isolation asserts `topic` branch is completely untouched, (4) failure-propagation test confirms omitting reset makes the suite fail and all temp dirs are cleaned up. Added `work/R03-T048/check.py` (122 lines), `expected_vs_actual.md`, `inputs.json`, `versions.txt` — 358 lines across 6 files.",
        technicalRationale: "Introducing a formal pytest-style test suite under `tests/guides/` establishes a scalable, maintainable pattern for validating all documentation guides — not just this one. The 4 test cases cover the full behavioral surface: correct operation, branch isolation, error propagation, and resource cleanup. This directly aligns the documentation repo with standard software engineering quality practices."
      },
      // ---- PR #79 ---- R03-T049
      {
        taskId: "R03-T049 — PR #79",
        prTitle: "docs: add prediction and verification exercise for git revert",
        prUrl: "https://github.com/S-AI-Projects/first-contributions/pull/79/changes",
        status: "Merged",
        date: "21 November 2026",
        codeModifications: "Modified `docs/additional-material/git_workflow_scenarios/reverting-a-commit.md` — appended a 'Prediction-and-Verification Exercise: Reverting Commit C' section. Builds a 3-commit repo (A: notes.txt 'alpha', B: appended 'beta', C: todo.txt 'one') with `topic` at B, asks the reader to predict the state after `git revert --no-edit <commit-C-hash>`, then verifies: (1) a new Revert commit D is created preserving A→B→C→D history, (2) HEAD moves to D, (3) todo.txt is deleted from working tree, (4) `topic` branch is untouched at B. Added `work/R03-T049/check.py` (209 lines), `expected_vs_actual.md` (26 check rows), `inputs.json`, and `versions.txt` — 386 lines across 5 files.",
        technicalRationale: "Unlike `git reset`, `git revert` is non-destructive: it adds a new revert commit rather than rewriting history, making it the only safe undo on shared/remote branches. A prediction-first exercise forces contributors to reason about the commit graph before running the command. This builds an accurate mental model of how `git revert` preserves the original commit C in history (unlike `reset --hard` which erases it)."
      },
      // ---- PR #80 ---- R03-T050
      {
        taskId: "R03-T050 — PR #80",
        prTitle: "docs: show git state transition for installing git on ubuntu",
        prUrl: "https://github.com/S-AI-Projects/first-contributions/pull/80/changes",
        status: "Merged",
        date: "21 November 2026",
        codeModifications: "Modified `docs/additional-material/git_workflow_scenarios/installing-git-ubuntu.md` — appended a 'Git State Transition: From Install to First Commit' section documenting 5 sequential stages with exact shell output: Stage 1 (git absent → `command not found`), Stage 2 (after `apt install git`, binary available but no identity set → `git commit` fails with `Author identity unknown`), Stage 3 (after `git config --global user.name/email`, identity set → commits work), Stage 4 (repo initialized and first commit made), Stage 5 (verify with `git log`). Added `work/R03-T050/check.py` (210-line automated verifier) — 377 lines across 2 files.",
        technicalRationale: "First-time Linux contributors frequently abandon setup mid-way because they hit `Author identity unknown` errors after installation and cannot tell whether the problem is with git itself or their configuration. Documenting the 5 precise state transitions with exact error messages at each stage provides a clear diagnostic ladder: if `git --version` works but `git commit` fails, the issue is config not installation."
      },
      // ---- Contributors.md entry (PR merged to upstream)
      {
        taskId: "Contributors List Entry",
        prTitle: "Add Harshit Jha to Contributors list",
        prUrl: "https://github.com/S-AI-Projects/first-contributions",
        status: "Merged",
        date: "21 November 2026",
        codeModifications: "Added name and GitHub profile link to `Contributors.md` as the standard first-contribution onboarding PR, following the repository's contributor addition workflow.",
        technicalRationale: "Completing the standard contributor onboarding PR demonstrates knowledge of the fork-branch-PR-merge workflow used universally in open-source projects, fulfilling the entry-level contribution requirement."
      }
    ]
  },

  // =====================================================================
  // FEATURED TECHNICAL PROJECTS
  // =====================================================================
  projects: [
    {
      title: "Hand Gesture Recognition & Control System",
      tagline: "Computer vision-based human-computer interaction system utilizing MediaPipe and OpenCV.",
      repoUrl: "https://github.com/harshitbuilds-dev",
      liveUrl: "",
      techStack: ["Python", "OpenCV", "MediaPipe", "NumPy"],
      problemStatement: "Traditional keyboard-and-mouse interfaces lack natural, touchless interaction paradigms for accessibility and hands-free control scenarios.",
      solutionArchitecture: "Engineered a real-time vision pipeline that extracts 21 hand landmarks per frame, detects gesture vectors through geometric angle calculations, and translates gestures into OS-level commands with minimal latency.",
      individualContribution: "Sole developer: configured real-time video stream ingestion, tuned landmark detection thresholds for varying lighting conditions, and packaged user configuration presets."
    },
    {
      title: "AI-Powered Academic Assistant",
      tagline: "Intelligent document retrieval and summarization tool for technical coursework.",
      repoUrl: "https://github.com/harshitbuilds-dev",
      liveUrl: "",
      techStack: ["Python", "Natural Language Processing", "Streamlit", "APIs"],
      problemStatement: "Students spend disproportionate time manually searching through dense academic textbooks and research papers to locate key definitions and summaries.",
      solutionArchitecture: "Developed a text preprocessing and vector embedding search pipeline that ingests PDF notes, indexes key concepts, and delivers context-aware concise explanations on demand.",
      individualContribution: "Designed the document parser, engineered prompt-retrieval chaining, and built the interactive web interface for seamless query interactions."
    }
  ],

  // =====================================================================
  // EDUCATION AND ACHIEVEMENTS
  // =====================================================================
  educationAndAchievements: {
    education: [
      {
        degree: "Bachelor of Technology in Computer Science (AI & ML)",
        institution: "Newton School of Technology (ADYPU)",
        expectedGraduationDate: "2028",
        academicStanding: "1st Year Undergraduate • Specialization in Artificial Intelligence & Machine Learning • Relevant Coursework: Data Structures, Python for AI, Linear Algebra & Calculus"
      }
    ],
    achievements: [
      {
        title: "10 Merged Pull Requests — S-AI-Projects Open Source",
        organization: "S-AI-Projects / first-contributions (GitHub)",
        date: "November 2026",
        description: "Authored and merged 10 documented pull requests (PR #71–80) into the official S-AI-Projects/first-contributions repository. Contributions include documentation engineering, automated pytest suites, and reproducible Git workflow examples spanning 9 distinct task IDs (R03-T041 to R03-T049).",
        verificationUrl: "https://github.com/S-AI-Projects/first-contributions"
      },
      {
        title: "Active Open-Source Contributor & Competitive Programmer",
        organization: "Newton School of Technology",
        date: "2026",
        description: "Active participant in campus hackathons and algorithmic programming challenges, focusing on data structures and algorithmic efficiency. Regular open-source contributor targeting GSoC eligibility.",
        verificationUrl: "https://github.com/harshitbuilds-dev"
      }
    ]
  },

  // =====================================================================
  // CONTACT
  // =====================================================================
  contact: {
    email: "harshitjha0415@gmail.com",
    githubHandle: "harshitbuilds-dev",
    githubUrl: "https://github.com/harshitbuilds-dev",
    linkedinUrl: "https://www.linkedin.com/in/harshit--jha/"
  }
};

// Aliases for compatibility
PORTFOLIO_DATA.saiContributions = PORTFOLIO_DATA.githubContributions;

if (typeof window !== 'undefined') {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}
