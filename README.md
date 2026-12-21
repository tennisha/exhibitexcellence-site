# ExhibitExcellence

**You’re ready. Show it.** Created by **Tennisha Martin of [BGH Security](https://bghsecurity.com)**.

A local job-search utility for reviewing employer-published jobs, preparing application materials, practicing for interviews and tracking outcomes.

**[Read the full public user guide](https://exhibitexcellence.co/guide.html)** · [Project website](https://exhibitexcellence.co)

## Availability

This documentation is public and requires no sign-in. The utility is still a private Windows-first pilot; a public application download and final noncommercial release terms are being prepared. This website repository contains the informational website and documentation, not the application or anyone's personal data.

The instructions below apply once you have a copy of the pilot application files. The website ZIP cannot run the utility. Public documentation access does not grant access to the private application or change its licensing.

## Requirements

- Windows and a modern browser.
- Python 3.10 or newer; Python 3.12 is the tested version. Python is not bundled. Download it from [python.org](https://www.python.org/downloads/windows/) and enable **Add Python to PATH**.
- Your own PDF or DOCX resume for resume-based features.
- Internet for employer feeds, connection checks, updates and AI requests. Saved records can be reviewed offline.
- `pypdf` for PDF text import, and the current pilot's additional PDF library and suitable fonts for formatted exports. DOCX-to-PDF export also requires Microsoft Word desktop.
- Your own OpenAI or Claude API account, compatible model and API credits for cover letters, interview preparation and career planning. Chat subscriptions do not supply API credits. Research needs compatible web-search access.

Employer feeds, job review, application tracking and the existing local resume-suggestion workflow do **not** require an AI key.

## Install and launch

1. Install Python, open a new PowerShell window, and check `python --version`.
2. Extract your pilot application files. Open PowerShell in the folder containing `review_app.py`, `requirements.txt` and `Start-Pilot.cmd`.
3. Install the project requirements:

   ```powershell
   python -m pip install -r requirements.txt
   ```

   The current formatted-PDF features also use:

   ```powershell
   python -m pip install PyMuPDF
   ```

   PyMuPDF retains its AGPL/commercial terms. The application's final noncommercial release and dependency compatibility are still under review; these pilot instructions are not a new license grant.

4. Double-click **Start-Pilot.cmd**, or run:

   ```powershell
   python review_app.py --launch
   ```

5. The utility opens locally at `http://127.0.0.1:8765`. This loopback address is separate from the public HTTPS website. A fresh copy creates an empty local workspace.
6. Open **Search setup**, save preferences, upload a resume, select and check employers, then **Refresh selected employers**.

To stop the helper, use **Stop-Pilot.cmd** or `python review_app.py --stop`. Closing the browser tab does not stop it. If port 8765 is occupied, use `python review_app.py --launch --port 8768` and the printed address.

## Features and use cases

| Function | How to use it | Use case |
| --- | --- | --- |
| Search preferences | In **Search setup**, set annual USD total-compensation minimum, preferred minimum and target; role tracks and levels; title keywords; work modes; and relocation preferences. | Focus on director roles while allowing selected senior-manager opportunities, or choose individual-contributor or entry-level roles. |
| Employer selection and discovery | Select employers, save, check connections and refresh. Load the optional revenue directory to browse sectors or top-50 matches. Paste official careers URLs to check additional supported boards. | Explore employers directly without depending on a paid job aggregator. Directory entries are not automatically connected feeds. |
| Resume upload | In **Your resumes**, upload a PDF/DOCX and preview extracted text. | Add your own baseline without editing configuration files. Files are limited to 10 MiB; PDFs must have readable text, no encryption and at most 20 pages. |
| Job review | Browse six numbered rows per page, filter results and select a title for its evidence panel. Use **Save**, **Skip**, **Already applied**, **Undo** or **Move to review**. | Keep useful opportunities organized while retaining earlier choices. |
| Experience checks | Review **Required**, **Nice to have** and **Status unclear** before tailoring; answer with facts you can support. | Identify a genuine requirement before spending time revising bullets. |
| Resume tailoring | On a saved job, choose **Tailor resume** or **Resume proof**, select a baseline and build suggestions. Accept, keep or edit passages; **Accept all & review changes** opens the reviewed draft. | Emphasize documented automation leadership for a quality role. The current engine uses source passages and conservative local suggestions, not an automatic AI rewrite. |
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

Keep a protected backup of `private/`. Before updating, stop the utility and back up your workspace. Use the update method supplied with your pilot copy, retain your own `private/` folder, restart and reload the browser. Do not replace your private data with examples or another person's workspace.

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

