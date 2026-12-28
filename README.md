# ExhibitExcellence

**You’re ready. Show it.** Created by **Tennisha Martin of [BGH Security](https://bghsecurity.com)**.

A local job-search utility for reviewing employer-published jobs, preparing application materials, practicing for interviews and tracking outcomes.

**[Read the full public user guide](https://exhibitexcellence.co/guide.html)** · [Project website](https://exhibitexcellence.co)

## Download the Windows pilot

**[Download ExhibitExcellence for Windows — v0.1.8-pilot](https://github.com/tennisha/exhibitexcellence-site/releases/download/v0.1.8-pilot/ExhibitExcellence-Windows-Tester.zip)** · [Release notes](https://github.com/tennisha/exhibitexcellence-site/releases/tag/v0.1.8-pilot)

The application ZIP contains the Python source, launchers, employer configuration and user instructions needed to run the utility on your own computer. The website repository’s automatic Source code archives contain the website. A fresh application copy includes no creator resumes, API keys or application history. Free for personal job searches and free community assistance under the project license. No resale or commercial use without written permission. Third-party terms remain separate.

## Requirements

- Windows and a modern browser.
- Python 3.10 or newer; Python 3.12 is the tested version. Python is not bundled. Download it from [python.org](https://www.python.org/downloads/windows/) and enable **Add Python to PATH**.
- Your own PDF or DOCX resume for resume-based features.
- Internet for employer feeds, connection checks, updates and AI requests. Saved records can be reviewed offline.
- `pypdf` for PDF text import, and the current pilot's additional PDF library and suitable fonts for formatted exports. DOCX-to-PDF export also requires Microsoft Word desktop.
- Your own OpenAI or Claude API account, compatible model and API credits for AI resume suggestions, cover letters, interview preparation and career planning. Chat subscriptions do not supply API credits. Research needs compatible web-search access.

Employer feeds, job review, application tracking and reopening saved resume reviews do **not** require an AI key. Generating new AI resume suggestions requires your selected provider’s key and credits.

## Install and launch

1. [Download ExhibitExcellence-Windows-Tester.zip](https://github.com/tennisha/exhibitexcellence-site/releases/download/v0.1.8-pilot/ExhibitExcellence-Windows-Tester.zip). Right-click it, choose **Extract All**, then open the extracted folder.
2. Install Python if needed. Python 3.12 is the tested version. Enable **Add Python to PATH** and check `python --version` in a new PowerShell window.
3. Double-click **Install-Pilot.cmd**. It creates a `.venv` in the application folder and installs required packages there.
4. For formatted PDFs, also run **Install-PDF-Support.cmd**. DOCX-to-PDF exports require Microsoft Word desktop. The optional PDF library retains its own terms; the project license does not clear the unresolved PyMuPDF combined-work question.
5. Double-click **Start-Pilot.cmd**. The app opens at `http://127.0.0.1:8765`. Complete Setup with your own preferences, resume and selected employers.
6. Use **Stop-Pilot.cmd** when finished. Closing the browser tab leaves the local helper running.

The [full user guide](https://exhibitexcellence.co/guide.html#install) includes requirements and troubleshooting.

## Features and use cases

| Function | How to use it | Use case |
| --- | --- | --- |
| Search preferences | In **Search setup**, set annual USD total-compensation minimum, preferred minimum and target; role tracks and levels; title keywords; work modes; and relocation preferences. | Focus on director roles while allowing selected senior-manager opportunities, or choose individual-contributor or entry-level roles. |
| Employer selection and discovery | Select employers, save, check connections and refresh. Load the optional revenue directory to browse sectors or top-50 matches. Paste official careers URLs to check additional supported boards. | Explore employers directly without depending on a paid job aggregator. Directory entries are not automatically connected feeds. |
| Employer updates | In **Search setup → Employers & connections**, choose **Check for updates**. Select any new companies, save and refresh jobs. | Get newly published connections while keeping saved jobs, uploaded resumes, application versions, keys and selections. New companies are not automatically selected. |
| Resume upload | In **Your resumes**, upload a PDF/DOCX and preview extracted text. | Add your own baseline without editing configuration files. Files are limited to 10 MiB; PDFs must have readable text, no encryption and at most 20 pages. |
| Job review | Browse six numbered rows per page, filter results and select a title for its evidence panel. Use **Save**, **Skip**, **Already applied**, **Undo** or **Move to review**. | Keep useful opportunities organized while retaining earlier choices. |
| Experience checks | Review **Required**, **Nice to have** and **Status unclear** before tailoring; answer with facts you can support. | Identify a genuine requirement before spending time revising bullets. |
| Resume tailoring | On a saved job, choose **Tailor resume** or **Resume proof**, select a baseline, confirm use of your selected AI account and generate suggestions. Accept, keep or edit passages; **Accept all & review changes** opens the reviewed draft. | Emphasize documented automation leadership for a quality role. AI suggestions use your source passages and saved experience; review their evidence and every claim. |
| Reviewed PDF | Preview/download the reviewed draft and inspect the included changes. | Confirm accepted wording fits the original template. Word, fonts and PDF dependencies may be needed; edits that do not fit require shortening. |
| Cover letters | Open **Cover letter**, use the actual job description and reviewed resume, confirm API use and generate. Review, edit and save before exporting. | Prepare a specific hiring argument grounded in your experience. |
| Interview prep | In **Career services**, choose a saved/applied job and experience source, add facts, confirm API use and generate. | Review cited hiring research, practice questions and supported STAR drafts. STAR means Situation, Task, Action, Result. Confirm missing details rather than invent results. |
| Career planning, optional | Enter a target role, experience and constraints for a quick plan. Optionally enable **Use guided World Domination Planning**. | Explore stepping-stone roles, responsibilities to seek, proof to build and milestones. Other tools work without career management. |
| Guided inventory, optional | Describe your current situation across experience, topics, certifications, network, time, extracurricular, financial, professional and education categories. | Start with what you have and identify possible gaps. Blanks remain unknown. **Save goal & inventory** saves locally without an AI call or changing job preferences. |
| Application tracking | Choose a stage, enter known dates/notes and save in **Application tracker**. | Record recruiter screening, interviews, offers, rejection, withdrawal or getting the job. Unknown dates remain blank. |
| Submitted versions | Select the reviewed resume and cover letter, confirm they match what you sent, then record a submission version. | Preserve actual submitted wording independently of later edits. Preparing or downloading does not submit an application. |
| Progress and saved reports | Use **In motion**, **Application tracker** and saved Career services reports. | See actual local records and reopen earlier interview preparation or plans. Counts do not establish employer verification or automatic submission. |

## Connect AI

In the local utility, open **Search setup → AI provider & API keys**. Choose OpenAI or Claude, enter an available model and your key, then **Test, save & use provider**. The test makes a small billed API request without a resume.

Keys come from the [OpenAI API dashboard](https://platform.openai.com/api-keys) or [Claude API dashboard](https://platform.claude.com/settings/keys). They are encrypted for your Windows account and are not returned to browser storage. **Use saved provider** switches providers; **Remove saved key** removes that provider's saved key. Re-enter keys after changing computers or Windows accounts.

Review the input disclosure before generating. Research sends public company/role or target-career context to the provider; experience-aware drafting sends the selected private experience and other disclosed inputs. Removing contact fields does not anonymize career history. Provider charges and retention policies apply.

## Data, backups and updates

The application stores profiles, imported resumes, reviews, letters, API settings, tracking and reports in `private/`. Generated reports use `output/`; temporary work uses `tmp/`. These are not automatically backed up to GitHub. Apart from saved API keys, the utility does not encrypt workspace data.

Keep a protected backup of `private/` and `output/`. The in-app installer creates a local update backup and handles the restart. For a manual installation, stop the utility first and retain your own private data. Do not replace it with examples or another person's workspace.

## Update the app and employers without replacing saved work

Choose **Search setup → Employers & connections → Check for updates**. This checks the official app release and adds compatible company connections. Select new companies, save the selection, then refresh jobs. An AI key is not needed and no resume, saved job or API key is sent to the update service.

If an app release is available, save open edits in every tab and choose **Install update & restart EE**. EE verifies the official ZIP and its file inventory, makes a local backup of app files and saved work, installs the app files and restarts. A preservation check compares saved files before and after. Your jobs, resumes, reviewed drafts, applications, API settings and employer selections stay in place. Active saves, AI work, feed refreshes and connection checks must finish before installation.

A failed startup restores the previous app. For an interrupted update, run **Start-Pilot.cmd** to recover before opening EE. Keep the backup under **private/app-updates/** until you have checked the result. Backups stay on your computer and contain private information; protect them as you protect your resume and keys.

**One final manual update is required for v0.1.6 and earlier:** stop the app, back up the application folder, extract this release into the existing folder while keeping **private/** and **output/**, run **Install-Pilot.cmd**, then **Start-Pilot.cmd**. That installs the updater. Later compatible app releases use the button. Dependency or data-format changes, modified app files, development checkouts and separate app/data-folder configurations still need a manual update. The updater never installs Python or changes the virtual environment automatically.

## Common questions

- **No jobs in Saved:** save a role from the queue before preparing its application.
- **Missing description:** paste the employer's complete description in the resume review.
- **Unverified employer connection:** check its official careers URL. Unsupported, restricted and unavailable results do not establish that no jobs exist.
- **PDF export fails:** confirm the PDF dependency, fonts and original template; DOCX output needs Word. Shorten text that cannot fit. Your decisions remain saved.
- **AI or web research fails:** check the key, selected model, API billing and search access.
- **Saved-data error:** retain the files and your backup. Do not delete the private folder to clear the message; the saved record needs investigation.

[Full public instructions and troubleshooting](https://exhibitexcellence.co/guide.html).

## Creator and community

- [BGH Security](https://bghsecurity.com)
- [BlackGirlsHack](https://blackgirlshack.org)
- [Tennisha.com](https://tennisha.com)
- [Mother of Hackers](https://motherofhackers.com)


## License and permitted use

[Full license](LICENSE) · [Plain-language summary](https://exhibitexcellence.co/license.html) · [Third-party notices](THIRD_PARTY_NOTICES.md)

The custom license permits free personal job seeking, including paid work, and free community assistance. Resale, paid access, paid client services and other commercial use require written permission. Your personal application materials are excluded. PyMuPDF combined-work compatibility remains unresolved; adding the project license does not waive third-party rights.

## Value-focused AI resume review

With your own selected AI key and consent, EE reads the original resume, job description and saved experience. Action-only bullets are revised to foreground supported results or clearer contribution and scope. Existing accomplishments are sharpened while keeping their real outcomes, qualifiers, scale, periods and attribution. Documented qualitative value counts; metrics are not mandatory. Strong bullets can stay unchanged.

If value is not documented, EE can ask **Optional outcome details** questions tied to the original bullet. These are not job requirements. Add facts you can substantiate, choose **Save responses**, then **Generate a new version**. Answers alone do not change a resume. The new wording still needs your acceptance. Previously provided outcomes remain available under **Already provided**.

The review prioritizes up to 12 useful changes and up to 8 impact questions per run, within the original format. It does not invent savings, revenue, percentages, benefits or causal claims to make a bullet sound stronger. A separate AI factual review checks the changes and the questions. New engine reviews use these rules; earlier saved versions remain available.

## Included in v0.1.8-pilot

This release adds nine employer feeds and retains **Check for updates** for both app improvements and employer additions. Available app releases can be verified, backed up, installed and restarted from EE while preserving saved work. New employer additions stay unselected. Existing AI action/value reviews and original-format PDF exports remain available.

Job rows show short posting-requirement excerpts, preserving required and nice-to-have wording. Unloaded descriptions are marked explicitly. The default pay filter hides annual USD salary/total-pay ranges wholly below your minimum; unpublished pay remains separate. Choose **Published ranges reaching minimum** for stricter screening or **Show all pay** to review bonus/equity possibilities. These filters preserve saved work. Sidebar badges and the list use the same filters and explain the retained totals.

This release includes **203 configured employer feeds**, including **113 matches** in the optional 500-company revenue directory. The December 28 batch adds nine verified feeds: Abbott Laboratories, American Express, CSX, Dell Technologies, FirstEnergy, Howmet Aerospace, Texas Instruments, Vulcan Materials and WM (Waste Management). Its checked public windows returned 6,470 listings across roles and countries; these are not candidate matches or guaranteed worldwide coverage. Supported public systems now include Greenhouse, Ashby, Workday, Lever, SmartRecruiters and Oracle Candidate Experience, plus scoped Amazon searches. Open **Full job description** for indexes that omit the text. A connection is not a promise of permanent access, complete worldwide coverage or a job match.
