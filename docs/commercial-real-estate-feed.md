# Commercial real estate editorial RSS

The dedicated feed is an RSS 2.0 template at `feed/commercial-real-estate.xml`. Jekyll builds it to `_site/feed/commercial-real-estate.xml` on the existing website. The general RSS feed continues at `/feed.xml`.

## Approval and selection

Add the following to a published post's front matter only after David approves the article and image for third-party syndication. Append the category to any existing `categories` list. Keep the article's existing permalink and publication date.

```yaml
categories:
  - commercial-real-estate
cre_syndication: true
author: David Molina
image: /img/replace-with-a-rights-cleared-featured-image.jpg
image_alt: Describe the image for readers who cannot see it
```

- The category slug corresponds to the editorial label **Commercial Real Estate**. The feed requires that category and the literal YAML boolean `true`. Quoted `"true"`, a category alone, and an opt-in alone all leave a post outside the feed. Pages, unpublished and future-dated posts, and posts without a designated image are also excluded.
- Use the site's `image` field or its existing `featured_image` fallback. Use a root-relative site asset path or a public HTTPS URL. Verify the image URL is reachable without login and confirm syndication rights and attribution. theBrokerList recommends 1200 × 630 pixels. An image inside the article body alone does not qualify.
- Publish original, practical education that directly helps commercial owners, tenants, brokers, lenders, developers, or investors make a property decision. Examples include property underwriting, leasing, asset operations, site due diligence, and capital planning tied to a commercial asset. Verify claims, attribute sources, and disclose material relationships.
- Exclude property listings, book and event announcements, event recaps, sales calls to action, paid placements, unrelated construction or public bid tutorials, and general personal or business writing. A reference to a commercial property or broker is insufficient on its own.
- Preserve the original article URL. The feed uses the post's canonical override if set, otherwise its Jekyll permalink. Verify the original article URL and image after any move. Prefer absolute public URLs for inline links and images because readers may ignore `xml:base`.
- To withdraw future distribution, remove `cre_syndication` or set it to `false` and publish the change through the existing site workflow. Previously imported copies remain under the publisher's editorial control.

Each item includes the title, canonical link and GUID, original publication date, author, and rendered article HTML. The featured image is identified in Media RSS and appears above the article HTML. An eligible post appears on the next site build. Public access and theBrokerList's importer behavior can be verified once an approved item is live. Editorial acceptance remains with theBrokerList. [Author Publishing Requirements](https://blog.thebrokerlist.com/author-publishing-requirements/) · [Editorial guidelines](https://blog.thebrokerlist.com/blog-with-us/)

## Existing archive assessment · December 10, 2026

Reviewed published post titles, categories, and descriptions for direct CRE relevance, then read the plausible matches. No existing post was selected as ready to send as published.

| Published article | Disposition |
| --- | --- |
| [From Bid Analysis to Bid Submission: Teaching Contractors to Compete](https://davidcmolina.com/2026/11/10/from-bid-analysis-to-bid-submission-teaching-contractors-to-compete/) | Strongest instructional source. Its scope, estimate review, and go/no-go steps transfer to tenant improvements. The current version is a public contracting workshop recap with a training CTA. |
| [When Revenue, Equipment, and Sales Are Deceiving](https://davidcmolina.com/2026/06/30/when-revenues-equipment-and-sales-are-deceiving/) | Acquisition due diligence source. The article analyzes a business acquisition. An owner-occupier version could teach readers to assess the lease, owned premises, and property-related capital costs separately. |
| [From Yakima to the Columbia Basin](https://davidcmolina.com/2026/11/06/from-yakima-to-the-columbia-basin/) | Useful anecdote about a barbershop lease and occupancy costs. The published piece is a book-tour and community recap. |
| Community, Culture, and Commerce / Happy Hour & Fireside Chat | Networking and book-related event recaps. |
| The Principles of MESLO launch, audiobook, and sale posts | Book announcements and promotions. |
| It's You Vs. You Four Years Ago / residential housing and travel pieces | Personal writing. CRE references are incidental. |

**Representative article recommendation for approval**  
**What Owners and Tenants Should Verify Before Approving a Tenant Improvement Bid.** Adapt the November 10 article's scope and bid-review framework into a standalone CRE article. Use a permission-cleared or clearly hypothetical commercial lease example. Teach readers how to compare bid exclusions, establish who pays for each scope item, account for contingency, and connect buildout dates to rent commencement or occupancy. Close with a practical review checklist. Omit the workshop recap and training CTA. The source article has no designated featured image. Select a rights-cleared CRE image and alt text before approving distribution. This is an editorial proposal for the principal's review.

## Local review and deployment

1. Build with the repository's Ruby version and existing Bundler workflow. Use `JEKYLL_ENV=production bundle exec jekyll build` for the production-shaped check. At `http://127.0.0.1:4000`, use `bundle exec jekyll serve --host 127.0.0.1 --port 4000 --unpublished --future` for editorial preview.
2. Parse both feed files as XML with an RSS parser. Verify the general feed retains its pre-change entries. Check that the CRE feed's item count matches the articles approved for syndication. Each item needs the correct byline, date, canonical link and GUID, full content, and an absolute featured-image URL. Open the article and image anonymously.
3. David reviews and stages only the feed, its configuration exclusion, and this guide. Any article opt-in requires separate article and image approval. The repository documents a manual GitHub Pages release from `master`. Its existing Netlify configuration also builds with `bundle exec jekyll build` and publishes `_site`. Use the site's existing owner-operated release path and verify the hosting source in the owner dashboard if needed.
4. After release, confirm an anonymous GET returns HTTP 200 and parseable XML from [the CRE feed](https://davidcmolina.com/feed/commercial-real-estate.xml). Check its self-link, every approved article and image, and the [general feed](https://davidcmolina.com/feed.xml). Share the dedicated feed and the approved representative article with Linda only after separate authorization.

The current implementation intentionally has no approved items. A populated production feed and theBrokerList's live import remain release checks.

### Review build results

Ruby 3.2.2 and Jekyll 3.9.4 built the baseline, review, and fixture sites. Ruby's RSS parser accepted both feeds. The ten general-feed items and static channel metadata matched the baseline. The review CRE feed had zero items. A temporary fixture preview included two approved posts and excluded eight controls, including a category-only post, a quoted opt-in, a missing image, an unpublished post, and a future-dated post. The checks verified URL and GUID agreement, RFC 822 publication dates, author fallback, XML escaping, rendered HTML, and featured-image references.
