# Welcome to Docs0

Docs0 is a Markdown-based documentation website than runs on GitHub Pages. It is based on the Jekyll static site generator. In this page you will find all the information you need to customize the website.

You must follow only 3 steps:
- Configure the website by changing the parameters in the `_config.yml` file.
- Update the content of `_myassets` folder (images, css).
- Add your documents to the `_mydocs` folder (md, see sections below).

> If you also need to create custom layouts, you can do it by adding new files in the `_layouts` folder: in this case, please add `_my` suffix to the file name (e.g. `page_my.html`).


## Test Locally

You can run the website locally to see the changes before pushing them to the repository. To do this, you need to install Jekyll and the GitHub Pages gem.
See: [Setting up your GitHub Pages site locally with Jekyll](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/testing-your-github-pages-site-locally-with-jekyll)

Before publishing documentation changes, run the complete local validation:

```shell
npm run validate
```

This command builds the site and validates generated metadata, JSON-LD, optional machine-readable AI resources, internal links, anchors, local media, and external HTTP links. External URLs are deduplicated, redirects are followed, and inconclusive responses such as authentication failures or rate limits are reported as warnings. Requests to the same hostname are spaced by five seconds, while different hostnames are checked in parallel.

Set `url` in `_config.yml` to the public origin of the documentation site so canonical URLs, structured metadata, and the sitemap use the production domain.

To validate an existing `_site` build without making network requests, run:

```shell
npm run validate:site
```


## Cookie Banner

Enable the cookie banner in `_config.yml`:

```yaml
cookie_banner: true
cookie_policy_url: https://example.com/cookies
privacy_url: https://example.com/privacy
cookie_consent_required_url: https://content.okviz.com/v1/cookie/consent-required
```

The default is `false`. When enabled, Docs0 loads
[vanilla-cookieconsent 3.1.0](https://cookieconsent.orestbida.com/)
and adds a fixed cookie button in the bottom-left corner that opens the
preferences dialog. Visitors can
accept all cookies, reject optional cookies, or select categories.
Consent is stored for six months on the documentation hostname.

The banner retains the full OKVIZ configuration: English text, the Necessary,
Functionality, Performance, and Targeting categories, all cookie tables and
automatic cookie-clearing rules, and the bottom-left consent dialog. The provider
name comes from `company` (or `title`), and policy links use the settings above.
Colors follow the Docs0 theme. The catalog includes cookies used across the OKVIZ
website; review `assets/scripts/cookie-consent.js` when adapting it to another site.

The catalog also covers [Vimeo player cookies](https://help.vimeo.com/hc/en-us/articles/26080940921361-Vimeo-Player-Cookies):
security cookies under Necessary, player settings and registration cookies under
Functionality, and `vuid` under Performance. Cookies used by optional Vimeo features
only apply when those features are present. Cookies on Vimeo's domains cannot be
cleared by this site's JavaScript.

`cookie_consent_required_url` enables the same location check as OKVIZ. The endpoint
must accept a public GET request and return JSON with a boolean `required` property.
It must allow the site's origin through CORS when hosted on another domain. The
request sends no credentials or API secrets. The result is cached in `cc_required`
for 30 days on the documentation hostname.

When `required` is `true`, the banner asks for consent. When it is `false`, the
banner stays closed and all categories are accepted automatically if the visitor
has no saved choice. Existing choices are preserved, including a rejection saved
while the location request is pending. Leaving the URL blank requests consent
everywhere. An HTTP error, invalid response, CORS failure, or five-second timeout
also requests consent; a failed lookup is not cached.

Video consent and Draper initialization are maintained in `assets/scripts/main.js`.
The cookie catalog and banner configuration are in `assets/scripts/cookie-consent.js`.
Minified copies are kept alongside these JavaScript files; TypeScript and React are
not required.
Server-side consent logging and application telemetry remain separate integrations.

Custom optional scripts must use CookieConsent's
[script management attributes](https://cookieconsent.orestbida.com/advanced/manage-scripts.html),
such as `type="text/plain" data-category="performance"`, or explicitly check
`CookieConsent.acceptedCategory("performance")`. Listing a cookie in the catalog
does not automatically block arbitrary scripts. Video embeds use the handling below.

### Embedded Videos

With `cookie_banner: true`, Vimeo and YouTube iframes show a placeholder until both
Functionality and Performance cookies are accepted, matching OKVIZ. Clicking the
placeholder opens the cookie preferences. Accepting both categories loads the
player; withdrawing either removes it and restores the placeholder.

Use lowercase iframe tags with an explicit closing tag, including when the opening
tag spans multiple lines. Existing `.video-container` wrappers are supported:

```html
<div class="video-container">
    <iframe src="https://player.vimeo.com/video/123456789" title="Video demonstration" allowfullscreen></iframe>
</div>
```

During the Jekyll build, iframe markup is placed in inert templates so video players
cannot make requests before consent, including while the location check is pending.
The browser script restores other iframe providers immediately. YouTube's
`youtube-nocookie.com` embeds follow the same consent rules. Local `<video>` files
are unaffected. With the banner disabled, all embeds retain their normal behavior.

## Draper Ads

Set the Draper target registered for your website in `_config.yml`:

```yaml
draper_target_id: okviz-com
draper_affiliate_tag:
```

Use `sqlbi-com` for SQLBI. Leave `draper_target_id` blank to disable ads.
`draper_affiliate_tag` optionally supplies the affiliate tag for ad links.

Place an ad anywhere in page content with an HTML tag:

```html
<draper size="300x250" />
```

`size` is the requested width and height in pixels, separated by `x`. Each value
must be a positive integer of at most four digits. Choose a size available for
the configured Draper target. The explicit closing form is also supported:

```html
<draper size="580x90"></draper>
```

Keep the opening tag on one line and put it on its own paragraph when writing
Markdown. Multiple slots are supported. Examples inside Markdown code fences or
inline code remain examples. Invalid sizes and disabled slots remain hidden.
Slots shrink proportionally to fit the content column on narrow screens.

Docs0 converts these tags through a Liquid include during the Jekyll build, so
the self-closing form works without a custom plugin on GitHub Pages. The Draper
1.2.0 library is included locally among the site's scripts when
`draper_target_id` is configured. Ads are requested as valid slots enter the
viewport.

When `cookie_banner: true`, ads are requested only after Targeting consent. Revoking
that consent reloads the page to stop the renderer and its pending requests.
When the banner is disabled, ads load without a consent check. Ads and cookie
controls are hidden when printing.

## Directory Structure

User content is placed in folders starting with `_my` prefix (e.g. `_mydocs`, `_myassets`), this way it is easier to understand what is part of the website structure and what is not.

Documentation content is placed in the `_mydocs` folder. The folder structure is used to create the navigation menu of the website.  
Each document is a Markdown file with a ***.md*** extension.

Folders, files and images must be named using the following rules:

- **Don't put spaces** or other special characters ***(_ & , ; : % $ " ' / \\ ? ! @)*** in file names.  
For example: ***this-is-a-new-file.md*** instead of ***this is a new_file.md***.
- **Use lowercase** file names.
For example: ***dropdown1.png*** instead of ***Dropdown1.png***.

> Note that folders and files starting with an underscore (***_***) are ignored by the system, so if you need to create some internal files, please use this prefix or (better) place them in a folder starting with `_my` (e.g. `_myinternal`).


## Editing Conventions (and Markdown Syntax)

Markdown documents are simple text files with additional special syntax that you can use to style your content, embed images, or create links. 

These documents are interpreted, this means that **what you write is not exactly what will appear** on the website, for this reason, it is recommended to use the VSCode preview pane to see the final result while editing.

> **NOTE:** Don't use any Markdown flavor, just standard Markdown syntax.

Jump to:
- [Header](#header)
- [Body](#body)
- [Title](#title)
- [Paragraph](#paragraph)
- [Carriage Return](#carriage-return)
- [Bold](#bold)
- [Italic](#italic)
- [Bold Italic](#bold-italic)
- [Unordered List](#unordered-list)
- [Ordered List](#ordered-list)
- [Table](#table)
- [Notice](#notice)
- [Code](#code)
- [Line](#line)
- [Link](#link)
- [Screenshot (Image)](#screenshot-image)
- [Screencast (Video)](#screencast-video)
- [Badges](#badges)
- [Color Cells](#color-cells)
- [Next Reading](#next-reading)
- [TODOs](#todos)
- [Comments](#comments)


### Header

Every file must contain a header (Front Matter) in the following format (note that the ***\-\-\-*** lines are required):

    ---
    layout:             page
    title:              Document title
    description:        Document description in HTML meta/Next Reading/Related
    menu_title:         Document title in menu
    next_title:         Document title in Next Reading section
    body_class:         Document body CSS class name
    published:          true
    unlisted:           false
    draft:              false
    nodraft:            false
    date:               2021-11-15
    modified:   	    2022-07-20
    order:              /01/02/document-title
    toc:                true
    toc_h_min:          (site setting - default 2)
    toc_h_max:          (site setting - default 3)
    breadcrumbs:        true
    version:            2.0
    available:          Availability note
    premium:            /01/premium.md
    internal:           Internal reference (not displayed)
    next_reading:       false
    next_reading_title: Next Reading
    next_reading_ol:    false
    related:        
        - page-1.md
        - page-2.md, 
        - /folder/page-3.md
    related_title:      Related Pages
    pdf:                true
    ---

Parameters:

- **layout:** always set the value ***page***.
- **title:** set the title of the document.
- **description:** (optional) a page description used in page meta and the ***Next Reading***/***Related*** sections
- **menu_title:** (optional) set a title for the navigation menu, if you want to make it different from the main title.
- **next_title:** (optional) set a title for the ***Next Reading*** section of the pages, if you want to make it different from the main title.
- **body_class:** (optional) set a custom CSS class for the body of the document.
- **published:** set ***true*** to display the document on the website. 
- **unlisted:** set ***true*** to hide the document from the navigation menu.
- **draft:** (optional) set ***true*** to show a notice that the document is not completed. The notice also appears automatically when the document is empty. A &lt;todo&gt;&lt;/todo&gt; tag does not mark the page as a draft. Set ***nodraft: true*** to avoid displaying the notice for an intentionally empty page.
- **date:** set the creation date of the document.
- **modified:** set the date of the last modification of the document.
- **no_date:** (optional) set ***true*** to hide the date.
- **order:** set a string to be used to sort the document in the navigation menu - check existing files to know how sorting works. In general, if the page is the child of a node, it is necessary to insert the order attribute of the parent node plus a slash ***/*** and a number (if you want to give a static position) or a sanitized version of the title (without spaces and special characters - if you want to use alphabetical sorting). Note that numbers come  before letters (as they are placed before in the ASCII table); if you want that they are placed after letters, you need to enclose them in curly braces: e.g. ***zzz*** is after ***01*** but before ***{01}***.
- **toc:** (optional) set ***false*** to hide the automatic table of contents.
- **toc_h_min:** (optional) set the minimum heading level to include in the table of contents. This setting is set at the site level in the `_config.yml`. Default is 2.
- **toc_h_max:** (optional) set the maximum heading level to include in the table of contents. This setting is set at the site level in the `_config.yml`. Default is 3.
- **breadcrumbs:** (optional) set ***false*** to hide the breadcrumb.
- **internal:** (optional) used to define some internal reference, useful for maintenance - not displayed on the website.
- **next_reading:** (optional) set **true** to show the ***Next Reading*** section at the end of the page. Note there is also a [special template tag](#next-reading) you can use to obtain the same result, useful if you need to place it on a different position.
- **next_reading_title:** (optional) set a custom title for the ***Next Reading*** section. Default is: "Next Reading". It can be **false** to deactivate title. You can change the title at the site level by editing the **next_reading_title** variable in the `_config.yml` file.
- **next_reading_ol:** (optional) list items as ordered list.
- **related:** (optional) define a list of pages related to this one; you can use URLs relative to the _mydocs root (they must start with a slash) or relative to the same parent path (no slashes at the beginning) - **../** is not supported. At the bottom of the page will be displayed a section like ***Next Reading***. If defined, the **next_reading** option will be ignored.
- **related_title:** (optional) set a custom title for the related section. Default is: "Related Pages". You can change the title at the site level by editing the **related_title** variable in the `_config.yml` file.
- **pdf:** (optional) set ***true*** to enable the PDF download button. Note that you can set the PDF download button at the site level by editing the **pdf** variable in the `_config.yml` file.

### Body

Here is a common list of elements you may want to use in your documents. For the full syntax, check out this [external guide](https://www.markdownguide.org/basic-syntax/)

#### Title

Use titles to separate sections of the document. The table of content is automatically created using the structure you define with titles.

> Note that **Title 1** is used as the main title of the document - don't use it.

<table>
    <tr>
        <th>Markdown</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>## Title 2</pre>
        </td>
        <td>
            <h2 class="no_toc">Title 2</h2>
        </td>
    </tr>
    <tr>
        <td>
            <pre>### Title 3</pre>
        </td>
        <td>
            <h3 class="no_toc">Title 3</h3>
        </td>
    </tr>
    <tr>
        <td>
            <pre>#### Title 4</pre>
        </td>
        <td>
            <h4 class="no_toc">Title 4</h4>
        </td>
    </tr>
    <tr>
        <td>
            <pre>##### Title 5</pre>
        </td>
        <td>
            <h5 class="no_toc">Title 5</h5>
        </td>
    </tr>
    <tr>
        <td>
            <pre>###### Title 6</pre>
        </td>
        <td>
            <h6 class="no_toc">Title 6</h6>
        </td>
    </tr>
</table>


#### Paragraph

Define paragraphs by inserting a blank line between them.

<table>
    <tr>
        <th>Markdown</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>This line is in paragraph 1.

This line is in paragraph 2.</pre>
        </td>
        <td>
            <p>This line is in paragraph 1.</p>
            <p>This line is in paragraph 2.</p>
        </td>
    </tr>
</table>

#### Carriage Return

Put at least two spaces after the end of a line and a carriage return, otherwise the carriage return alone will be ignored.

<table>
    <tr>
        <th>Markdown</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>This line is in line 1.  (two spaces here)
This line is in line 2.</pre>
        </td>
        <td>
            This line is in line 1.<br>
            This line is in line 2.
        </td>
    </tr>
</table>

#### Bold


<table>
    <tr>
        <th>Markdown</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>This text is **bold**.</pre>
        </td>
        <td>
            This text is <strong>bold</strong>.
        </td>
    </tr>
</table>

#### Italic

<table>
    <tr>
        <th>Markdown</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>This text is *italic*.</pre>
        </td>
        <td>
            This text is <em>italic</em>.
        </td>
    </tr>
</table>

#### Bold Italic

<table>
    <tr>
        <th>Markdown</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>This text is ***bold italic***.</pre>
        </td>
        <td>
            This text is <strong><em>bold italic</em></strong>.
        </td>
    </tr>
</table>


#### Unordered List
<table>
    <tr>
        <th>Markdown</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
<pre>
- Item A
- Item B
- Item C
</pre>
        </td>
        <td>
            <ul>
                <li>Item A</li>
                <li>Item B</li>
                <li>Item C</li>
            </ul>
        </td>
    </tr>
</table>

#### Ordered List

<table>
    <tr>
        <th>Markdown</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
<pre>
1. Item 1
2. Item 2
3. Item 3
</pre>
        </td>
        <td>
            <ol>
                <li>Item 1</li>
                <li>Item 2</li>
                <li>Item 3</li>
            </ol>
        </td>
    </tr>
</table>

#### Table

<table>
    <tr>
        <th>Markdown</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
<pre>
| Column A | Column B |
| --- | --- |
| Value 1A | Value 1B |
| Value 2A | Value 2B |
</pre>
        </td>
        <td>
            
            <table>  
                <thead>  
                    <tr>
                        <th>Column A</th>
                        <th>Column B</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Value 1A</td>
                        <td>Value 1B</td>
                    </tr>
                    <tr>
                        <td>Value 2A</td>
                        <td>Value 2B</td>
                    </tr>
                </tbody>
            </table>

        </td>
    </tr>
</table>

#### Notice

<table>
    <tr>
        <th>Markdown</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>> Use this syntax to write a notice.</pre>
        </td>
        <td>
            <blockquote><p>
                Use this syntax to write a notice.
            </p></blockquote>
        </td>
    </tr>
</table>

#### Code

<table>
    <tr>
        <th>Markdown</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>`Use this syntax to write a block of code.`</pre>
        </td>
        <td>
            <code>Use this syntax to write a block of code.</code>
        </td>
    </tr>
</table>

#### Line

<table>
    <tr>
        <th>Markdown</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>---</pre>
        </td>
        <td>
            <hr>
        </td>
    </tr>
</table>


#### Link

<table>
    <tr>
        <th>Markdown</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>[This website](https://docs.okviz.com)</pre>
        </td>
        <td>
            <a href="https://docs.okviz.com">This website</a>
        </td>
    </tr>
</table>

The URL of the links can be:

- **Absolute URL**  
    When you need to link a page external to the repo. For instance:

    `[OKVIZ website](https://okviz.com/)`

- **Relative URL**  
    When you need to link a page of the repo. 

    - If the page to link is in the same folder as the document, simply use the file name as the URL.  
        For example, ***smart-filter-pro/changelog.md*** contains the following link to ***smart-filter-pro/about.md***:

        `[About](about.md)`

    - If the page belongs to a different folder, you need to go up one level and include the new folder name in the URL.  
        For example, ***smart-filter-pro/changelog.md*** contains the following link to ***general/licensing.md***:

        `[Licensing](../general/licensing.md)`

- **Anchor**  
    Markdown automatically generates anchors for each title/heading you place in a document.
    An anchor is a way to identify a location in a document.  
    Every anchor has an ID equal to a sanitized version of the title it refers to.  
    For example, a title like this:

    `## Check for updates`

    has an anchor with this ID:

    `check-for-updates`

    Sanitizing the title means that spaces are replaced with dashes ***-*** and all special characters (such as & , ; :) are removed.

    You can create links to anchors by adding a # plus the anchor ID to the URL.  
    For example, ***smart-filter-pro/changelog.md*** contains this link to the Price section of ***general/licensing.md***:
	
    `[Licensing](../general/licensing.md#price)`

    If the link needs to point to an anchor on the same document, you can simply write # plus the anchor ID. 
    For instance:

    `[See "Check for updates" below](#check-for-updates)`

#### Screenshot (Image)

<table>
    <tr>
        <th>Syntax</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>&#60;img src="images/screenshot.png" width="500" alt="Color settings in the Power BI formatting pane"&#62;</pre>
        </td>
        <td>
            N/A
        </td>
    </tr>
</table>

You are not allowed to embed images in Markdown documents like in Word, but they must be referenced from another location. This means that you need to place image files in a separate folder to use them in a document.

Always create a folder called images in the parent folder of the document you are working on (if it doesn't exist) and put all the images in it. For example, the images of ***smart-filter-pro/about.md*** must be placed in the folder ***_mydocs/smart-filter-pro/images/***.

> Set a reasonable number of pixels in the ***width*** attribute of the &lt;img&gt; tag.

> Add a concise ***alt*** attribute that explains the relevant information in an image. Use `alt=""` only when the image is decorative and adds no information beyond the surrounding text.

> You can align text around images by adding `class="fr"` or `class="fl"` to the img tag.

> You can remove borders from images by adding `class="noborder"` to the img tag.

> You can avoid the zoom effect on images by adding `class="nozoom"` to the img tag.

#### Screencast (Video)

<table>
    <tr>
        <th>Syntax</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
<pre>&#60;video src="images/screencast.mp4" 
 autoplay loop muted width="500"&#62;&#60;/video&#62;</pre>
        </td>
        <td>
            N/A
        </td>
    </tr>
</table>

Like with images, you need to use a HTML syntax to embed videos in your pages. Follow the same rules and best practices of images.

> Be sure to include ***autoplay***, ***loop*** and ***muted*** attributes.

> Add nearby text that summarizes the action or result shown in each screencast. The documentation must remain understandable when the video cannot be viewed or processed.

#### Badges

Sometimes it is necessary to display the availability limits of a feature described by the document. You can do this by adding the ***available***, ***version*** or ***premium*** attributes in the [document header](#header) or, if you need to put this information in a different position on the page, you can use this syntax anywhere in the text:

<table>
    <tr>
        <th>Syntax</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>&#123;% include badge in="Mode A" %&#125;</pre>
        </td>
        <td>
            <div class="badge availability">Mode A</div>
        </td>
    </tr>
    <tr>
        <td>
            <pre>&#123;% include badge v="1.1.0" %&#125;</pre>
        </td>
        <td>
            <div class="badge version" title="Available from version 1.1.0">v1.1.0</div>
        </td>
    </tr>
    <tr>
        <td>
            <pre>&#123;% include badge premium=true %&#125;</pre>
        </td>
        <td>
            <div class="badge premium" title="Available to Premium users only">Premium ✦</div>
        </td>
    </tr>
</table>

#### Color Cells

You can include simple color cells in your pages.

<table>
    <tr>
        <th>Syntax</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>&#123;% include color value="#FF0000" %&#125;</pre>
        </td>
        <td>
            <div class="color-cell" style="background:#FF0000"></div>
        </td>
    </tr>
</table>

#### Next Reading

You can add a section containing a list of links to other pages at the same folder level. You can also use the ***next_reading*** option in the [document header](#header) to automatically display this section at the bottom of the page.

<table>
    <tr>
        <th>Syntax</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>&#123;% include next %&#125;</pre>
        </td>
        <td>
            <div class="next-reading" style="margin:0; width: 300px">
                <div class="title">Next Reading</div>
                <ul>
                    <li>
                        <a href="#">Second page</a>
                    </li>
                    <li>
                        <a href="#">Third page</a>
                    </li>
                </ul>
            </div>
        </td>
    </tr>
</table>

#### Notes (Blockquotes)

You can add notes to your documents by using the blockquote syntax.

<table>
    <tr>
        <th>Syntax</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>> This is an info note</pre>
        </td>
        <td>
            <blockquote class="blockquote">
                <p><span style="float:left; font-weight:600; margin:0 10px 0 0">i</span> This is an info note</p>
            </blockquote>
        </td>
    </tr>
    <tr>
        <td>
            <pre>>> This is an alert note</pre>
        </td>
        <td>
            <blockquote class="blockquote">
                <blockquote class="blockquote">
                    <p><span style="float:left; font-weight:600; margin:0 10px 0 0">!</span> This is an alert note</p>
                </blockquote>
            </blockquote>
        </td>
    </tr>
</table>

#### TODOs

You can add some placeholders and notes in unfinished documents, to keep track of the content to be edited or the tasks to be performed. **TODOs are not displayed on the rendered page**, but are still visible if you inspect the HTML in the browser. If you need to add truly hidden content, use comments. A TODO does not add a draft notice; set `draft: true` in the document header when the entire page is not ready for publication.

    <todo>Take a screenshot</todo>

You can choose to render the TODOs in the page by adding the `visible` attribute:

<table>
    <tr>
        <th>Syntax</th>
        <th>Rendered Output</th>
    </tr>
    <tr>
        <td>
            <pre>&lt;todo visible&gt;This page will contain a screenshot of the described feature.&lt;/todo&gt;</pre>
        </td>
        <td>
            <div class="todo">
                This page will contain a screenshot of the described feature.
            </div>
        </td>
    </tr>
</table>

#### Comments

To comments lines of text, **DO NOT USE** the standard HTML syntax `<!-- Comment -->`, as it is inspectable in the browser. Instead, use the following syntax: 

    {% comment %}

        This is a comment

    {% endcomment %}
