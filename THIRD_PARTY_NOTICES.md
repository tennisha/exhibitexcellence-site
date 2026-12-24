# Third-party notices and dependency limits

The root [LICENSE](LICENSE) covers only original ExhibitExcellence materials and rights its licensor controls. Third-party licenses and service terms remain independent. This file is a notice, not a representation that every distribution combination has been legally cleared.

## pypdf — required PDF text import

The application declares `pypdf==7.4.2`. The project identifies its license as **BSD-3-Clause**. Copyright belongs to the pypdf contributors. Its notices and conditions must be preserved when distributing that component; the ExhibitExcellence commercial-use restriction does not apply to pypdf itself.

- Project and license: https://github.com/py-pdf/pypdf/blob/main/LICENSE
- Version metadata: https://pypi.org/project/pypdf/7.4.2/

The application ZIP contains a dependency declaration, not a bundled pypdf wheel or runtime. Setup obtains the package separately and its installed license remains applicable.

## PyMuPDF and MuPDF — optional formatted PDF features

`requirements-pdf.txt` declares `PyMuPDF==2.3`; `Install-PDF-Support.cmd` invokes its installation. The PDF integration imports PyMuPDF to inspect, edit and export documents.

The publisher offers PyMuPDF under **AGPLv3 or commercial terms**. Underlying MuPDF and related third-party components retain their own notices and terms. No Artifex commercial license has been obtained or represented as included in this project.

- Publisher's licensing information: https://pymupdf.io/licensing
- Project license information: https://github.com/pymupdf/PyMuPDF

**Unresolved compatibility issue:** ExhibitExcellence's noncommercial restriction does not waive AGPL obligations or establish permission to distribute a combined PDF-enabled application under incompatible restrictions. Merely making this dependency optional or installing it separately is not a determination of compatibility. Obtain the necessary rights or use a compatible implementation before distributing a combined work. The PDF implementation has not been changed by adding a license or this notice.

## Python, Windows, Microsoft Word and fonts

The ZIP does not bundle Python, Microsoft Word, Windows or font files. Their owners' licenses remain applicable. Using Word for DOCX-to-PDF export requires a separately licensed installation. Having a font installed does not establish permission to redistribute the font.

- Python licensing: https://docs.python.org/3/license.html

## Provider services, employer content and directory data

OpenAI, Anthropic, employer career portals and other external services have separate terms, access limits and charges. Their trademarks, job descriptions and content are not licensed by the ExhibitExcellence license. The optional revenue directory is fetched into the user's `private/` folder and is not redistributed in the clean source ZIP. The application's license does not grant rights to redistribute another party's content or a user's personal records.

## Distribution inventory

The source-only application ZIP and website ZIP use explicit file allowlists. They exclude personal workspace data, API keys, Git history and third-party runtimes. `PACKAGE-MANIFEST.json` identifies the application files and hashes in each newly built application ZIP. Preserve this notice, the applicable licenses and any separately supplied third-party notices when sharing a permitted copy.
