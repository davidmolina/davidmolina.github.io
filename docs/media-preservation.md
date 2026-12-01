# Digital Media Preservation Plan

## Scope

Build a private archive that can be maintained independently of davidcmolina.com, the original publishers, and the Internet Archive. Start with the 28 historical press entries listed below. Add future interviews, coverage, broadcasts, podcasts, panels, and other media appearances through the same intake process. The public Jekyll site remains a discovery surface for citations and media cleared for republication.

This is a planning document. Its source register records the completed link audit. Captures listed here are references to copies hosted by the Internet Archive. No local preservation copy or permission is implied.

## Private archive architecture

Use a private working directory outside the Jekyll checkout. Keep it accessible only to the steward and authorized collaborators. Store digital masters, rights records, credentials, and operational logs outside the public repository. Keep the inventory portable so the steward can restore or move the archive without the website or any particular cloud vendor.

```text
media-archive/
  inventory/media.jsonl
  items/<stable-id>/
    originals/
    derivatives/
    transcripts/
    integrity/SHA256SUMS
  rights/<stable-id>/
  logs/
```

- **Originals.** Preserve the best authorized source as received, including original MP3 or WAV audio, MP4 video, PDF print material, HTML or WARC web captures, and images where available. Record original filename, source, acquisition date, MIME type, byte count, and who supplied it. Keep the incoming bytes intact. Record later versions as separate files.
- **Derivatives.** Store any normalized playback copies, web previews, or access PDFs separately. Record the source asset and transformation. Treat a press page, an embedded recording, and any downloaded master as distinct artifacts.
- **Transcripts.** Request an official transcript or captions from the producer first. Where permitted, create and review transcripts against the recording, recording language, speakers, timestamps, and review status. Keep a UTF-8 text or Markdown transcript and optionally WebVTT for timed captions. Keep translations, drafts, and transcript corrections traceable to the source version.
- **Rights evidence.** Record copyright owner, any additional rights holders, license or permission basis, permitted uses, required credit, territory, duration, restrictions, and evidence reference. Track private preservation, transcription, and public republication permissions independently. Treat unknown permission as pending. Obtain clearance before public use and review third-party photos, music, and video separately. Public access or a Wayback capture does not grant permission to republish.
- **Public handoff.** Export only the specific cleared file or derivative, with its approved caption, attribution, and accessible text. Keep signed permissions, unpublished excerpts, private contacts, and the master inventory outside Jekyll.

## Inventory and future Python utility

Use a versioned UTF-8 JSON Lines inventory with one record per appearance. Use ISO 8601 dates and stable IDs independent of mutable titles and URLs. Use null for unknown values, and keep the publisher date, archive capture timestamp, and local acquisition timestamp in separate fields.

| Fields | Contents |
| --- | --- |
| `schema_version`, `id`, `title`, `published_on`, `publisher`, `creator`, `language`, `media_type` | Bibliographic metadata and stable identity. Record dates from the current press record and reconcile any differences against publisher evidence. |
| `original_url`, `alternatives[]`, `captures[]`, `link_checks[]` | Exact original URL, alternative URL and relationship, Wayback URI and capture timestamp, plus dated checks with observed status, final URL, and evidence of content match. |
| `assets[]` | Each file’s role, relative path, source URL or donor reference, acquisition timestamp, size, MIME type, SHA-256 digest, and parent asset ID for a derivative. |
| `transcripts[]` | Transcript file, linked recording, language, provenance, timestamps or caption format, and review and rights status. |
| `rights`, `recovery_status`, `notes` | Rights holder, preservation and publication permissions, confidential evidence reference, unresolved questions, and the next recovery action. |

For future implementation, recommend a small Python 3 CLI using `argparse`, `pathlib`, `json`, and `hashlib`. Start with commands to validate inventory records, register files supplied locally, write a SHA-256 manifest, and verify it. Add a read-only link-check command later. Keep all writes inside the private archive directory. Require explicit operator selection and documented authorization for any future acquisition step. A link check should report findings for review and leave source URLs and public pages untouched.

## Integrity, backups, and monitoring

- Compute SHA-256 from the received bytes at intake. Record it in the inventory and write a per-item manifest covering originals, derivatives, and transcripts. Verify before promoting files from intake, after copying or restoring, and on a proposed quarterly schedule. Compare against a separately backed-up manifest and investigate mismatches before replacing a known-good copy.
- Use a proposed 3-2-1 backup arrangement. Keep the encrypted working copy, an encrypted and normally disconnected local backup on separate media, and an encrypted offsite cloud backup with private access and version history. Keep recovery keys separate from the backup data. Include manifests, inventory, and rights records in every backup. Back up after each intake batch and test a sample restore quarterly.
- Start with a monthly manual review of original URLs, current alternatives, and captures. Log the date, HTTP status, final URL, access limitations, and whether the page still contains the right article or playable episode. A successful response can still be a generic platform page. Distinguish 404s and unrelated redirects from temporary errors, paywalls, and blocked automated requests. Confirm repairs against the content before updating the inventory or proposing a public link change.

## Intake for future appearances

1. Assign an ID and record the outlet, program, author or host, title, language, media type, publication date, and original URL. Add a pending entry if a URL or date is still forthcoming.
2. Ask the publisher or producer for the best available master, captions or transcript, and written permission specifying what may be retained, excerpted, or republished and how it must be credited.
3. Record the original link, verified alternatives, and an Internet Archive capture if one exists. When authorized, save the received source assets in the private archive and record provenance, rights, and SHA-256 hashes.
4. Review transcripts, captions, derivatives, and rights with the archive steward. Back up the package and verify file integrity before marking intake complete.
5. Export only the materials approved for public use. Keep unresolved permissions and recovery leads in the private inventory, and revisit them during the next integrity review.

## Priority recovery

| Item | Current evidence | Proposed recovery |
| --- | --- | --- |
| **Sabio Stories, June 16, 2017** | The SoundCloud embed endpoint returned 404 and the audit found no verified capture. | Ask Sabio or the original producer for the episode master, release metadata, and separate retention and republication permissions. Check for an authorized producer or guest copy if the original is unavailable. |
| **Skagit Talks, KSVR 91.7 FM, August 18, 2016** | The SoundCloud embed endpoint returned 404 and the audit found no verified capture. | Ask the station or program producer for the broadcast master or aircheck, rundown, and permission terms. Use the date and the segment title “Vet Coding” to identify the program. |
| **Operation Code Interviews with Vets in Tech, January 15, 2019** | The Libsyn source returned 404. The archived episode page is verified, and the site’s 2019 post identifies a possible direct audio source. The audio lead returned a rate-limit response during the audit. | Request the original master, show notes, and rights from Operation Code or the producer. Treat the archived episode page as metadata evidence and the direct MP3 as an unverified lead. |

[2019 site post](../_posts/2019-01-15-operation-code-interviews-with-vets-in-tech-david-molina-former-us-army-captain.md) · [Direct MP3 recovery lead](https://www.operationcode.org/podcast/audio/david-molina-interview.mp3)

## Historical source register

The dates and publisher names below follow the [existing press record](../press.md). Item labels help identify the entry. A dash means no separate verified alternative or capture was recorded in the Phase II audit. The Seattle Times, KOIN, and Portland Business Journal HTTPS links identify publisher endpoints that restricted automated access, so use the verified captures to confirm content.

| ID | Date | Publisher or program | Item | Original URL | Alternative URL | Internet Archive capture |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | 2019-03-13 | Latino Founder Hour | David Molina Geeking Out with Operation Code | [Original](https://www.youtube.com/watch?v=dQoQlziTE8M) | — | — |
| 02 | 2019-01-15 | Operation Code | Interviews with Vets in Tech, episode 002 | [Original](http://operationcode.libsyn.com/david-molina-interview-0) | — | [2024-11-11](https://web.archive.org/web/20241111025329/https://operationcode.libsyn.com/david-molina-interview-0) |
| 03 | 2018-01-17 | The Hum | Hacking Entrepreneurship | [Original](https://medium.com/the-hum/hacking-entrepreneurship-an-interview-with-david-molina-of-operation-code-12a7e199e4e0) | — | — |
| 04 | 2017-11-17 | Oregon Veterans News Magazine | Code Warriors | [Original](https://operationcode.s3-us-west-2.amazonaws.com/veterans_news_magazine_nov2017.pdf) | — | — |
| 05 | 2017-07-03 | Treehouse | Connecting Veterans with Code Skills | [Original](https://blog.teamtreehouse.com/operation-code-connecting-veterans-with-code) | — | — |
| 06 | 2017-06-16 | Sabio | Sabio Stories | [Original](https://soundcloud.com/wesabio/davemolina) | — | — |
| 07 | 2017-06-07 | The Denver Post | Veterans in Residence shared office space | [Original](http://www.denverpost.com/2017/06/07/wework-veterans-in-residence-shared-office-space/) | [HTTPS destination](https://www.denverpost.com/2017/06/07/wework-veterans-in-residence-shared-office-space/) | — |
| 08 | 2017-05-30 | USA Today | Here’s what you need to land America’s best jobs | [Original](https://www.usatoday.com/story/tech/news/2017/05/30/heres-what-you-need-land-americas-best-jobs/101730006/) | — | [2026-03-08](https://web.archive.org/web/20260308200031/https://www.usatoday.com/story/tech/news/2017/05/30/heres-what-you-need-land-americas-best-jobs/101730006/) |
| 09 | 2017-05-03 | Backchannel | Thousands of Veterans Want to Learn to Code — But Can’t | [Original](https://backchannel.com/thousands-of-veterans-want-to-learn-to-code-but-cant-7ed60c167a61) | [WIRED](https://www.wired.com/story/thousands-of-veterans-want-to-learn-to-code-but-cant/) | — |
| 10 | 2017-04-24 | Opensource.com | How Operation Code helps veterans learn programming skills | [Original](https://opensource.com/article/17/4/operation-code-mentors-veterans) | — | — |
| 11 | 2017-04-03 | Fast Company | Why More Tech Companies Are Hiring People Without Degrees | [Original](https://www.fastcompany.com/3069259/why-more-tech-companies-are-hiring-people-without-degrees) | — | — |
| 12 | 2016-08-29 | The Seattle Times | Seattle coding-school tuition to be covered by GI Bill | [Original](http://www.seattletimes.com/news/seattles-code-fellows-wins-approval-under-gi-bill/) | [Publisher HTTPS](https://www.seattletimes.com/news/seattles-code-fellows-wins-approval-under-gi-bill/) (access restricted) | [2023-03-24](https://web.archive.org/web/20230324001552/https://www.seattletimes.com/news/seattles-code-fellows-wins-approval-under-gi-bill/) |
| 13 | 2016-08-18 | Skagit Talks, KSVR 91.7 FM | Vet Coding | [Original](https://soundcloud.com/skagit-talks/8-18-2016-vet-coding) | — | — |
| 14 | 2016-08-01 | Veteran on the Move | Get coding now with Operation Code | [Original](http://www.veteranonthemove.com/get-coding-now-with-operation-code-army-veteran-and-founder-david-molina/) | [HTTPS destination](https://veteranonthemove.com/get-coding-now-with-operation-code-army-veteran-and-founder-david-molina/) | — |
| 15 | 2016-06-07 | Mentoring Developers | How to pick a programming language, part 2 | [Original](http://mentoringdevelopers.com/episode-36-how-to-pick-a-programming-language-to-learn-for-new-developers-part-2/) | [HTTPS destination](https://mentoringdevelopers.com/episode-36-how-to-pick-a-programming-language-to-learn-for-new-developers-part-2/) | — |
| 16 | 2016-03-21 | Humans of Tech | Operation Code | [Original](http://www.humansoftech.com/work/#/operationcode/) | — | [2019-03-06](https://web.archive.org/web/20190306022839/http://www.humansoftech.com/work/#/operationcode/) |
| 17 | 2016-03-20 | Software Engineering Daily | Helping Veterans Learn to Code with David Molina | [Original](http://softwareengineeringdaily.com/2016/03/20/helping-veterans-learn-code-david-molina/) | [HTTPS destination](https://softwareengineeringdaily.com/podcasts/helping-veterans-learn-code-david-molina/) | — |
| 18 | 2016-01-07 | GeekWire | When the call of duty is technology, veterans rally to support each other through Operation Code | [Original](http://www.geekwire.com/2016/call-duty-technology-veterans-rally-support-operation-code/) | [HTTPS destination](https://www.geekwire.com/2016/call-duty-technology-veterans-rally-support-operation-code/) | — |
| 19 | 2015-11-11 | TechCrunch | Few options for veterans looking to enter tech | [Original](http://techcrunch.com/2015/11/11/few-options-for-veterans-looking-to-enter-tech/) | [HTTPS destination](https://techcrunch.com/2015/11/11/few-options-for-veterans-looking-to-enter-tech/) | — |
| 20 | 2015-11-08 | International Business Times | Coding boot camps go after veterans to take Silicon Valley's vacant tech jobs | [Original](http://www.ibtimes.com/coding-boot-camps-go-after-veterans-take-silicon-valleys-vacant-tech-jobs-2174421) | [HTTPS destination](https://www.ibtimes.com/coding-boot-camps-go-after-veterans-take-silicon-valleys-vacant-tech-jobs-2174421) | — |
| 21 | 2015-07-15 | National Military Examiner | Nonprofit Operation Code announces founding board of directors | [Original](http://www.examiner.com/article/non-profit-operation-code-announces-founding-board-of-directors?CID=examiner_alerts_article) | — | [2015-08-02](https://web.archive.org/web/20150802133229/http://www.examiner.com/article/non-profit-operation-code-announces-founding-board-of-directors) |
| 22 | 2015-04-25 | Más Wired | Operation Code wants veterans to work in tech | [Original](http://www.maswired.com/operation-code-wants-veterans-to-work-in-tech/) | [Latina Lista](https://latinalista.com/operation-code-wants-veterans-to-work-in-tech/) | — |
| 23 | 2015-04-15 | KOIN 6 News | GI Bill should cover code school | [Original](http://koin.com/2015/04/15/veteran-gi-bill-should-cover-code-school/) | [Publisher HTTPS](https://koin.com/2015/04/15/veteran-gi-bill-should-cover-code-school/) (access restricted) | [2016-01-02](https://web.archive.org/web/20160102055649/http://koin.com:80/2015/04/15/veteran-gi-bill-should-cover-code-school/) |
| 24 | 2015-04-14 | KUNP Univision | Oportunidades para veteranos | [Original](http://kunptv.com/news/oportunidades-para-veteranos) | — | [2022-09-25](https://web.archive.org/web/20220925014915/https://kunptv.com/news/oportunidades-para-veteranos) |
| 25 | 2015-04-14 | Portland Business Journal | Portland entrepreneur aims to train military vets for software jobs | [Original](http://www.bizjournals.com/portland/blog/techflash/2015/04/portland-entrepreneur-aims-to-train-military-vets.html) | [Publisher HTTPS](https://www.bizjournals.com/portland/blog/techflash/2015/04/portland-entrepreneur-aims-to-train-military-vets.html) (access restricted) | [2015-04-18](https://web.archive.org/web/20150418031521/http://www.bizjournals.com:80/portland/blog/techflash/2015/04/portland-entrepreneur-aims-to-train-military-vets.html) |
| 26 | 2015-04-11 | The Bend Bulletin | Bend veterans connect with Operation Code | [Original](http://www.bendbulletin.com/localstate/3053094-151/bend-vets-connect-with-operation-code#) | — | [2015-07-30](https://web.archive.org/web/20150730022806/http://www.bendbulletin.com/localstate/3053094-151/bend-vets-connect-with-operation-code) |
| 27 | 2015-01-30 | National Military Examiner | Operation Code provides career opportunities for military veterans | [Original](http://www.examiner.com/article/operation-code-provides-career-opportunities-for-military-veterans) | — | [2015-09-04](https://web.archive.org/web/20150904074255/http://www.examiner.com:80/article/operation-code-provides-career-opportunities-for-military-veterans) |
| 28 | 2014-11-11 | SwitchUp | Why veterans will make excellent programmers | [Original](https://www.switchup.org/blog/why-veterans-will-make-excellent-programmers) | — | — |
