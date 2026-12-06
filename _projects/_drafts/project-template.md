---
title:          Project Title
image:          placeholder.jpg
summary:        A brief (<160 character) summary of the project, shown on mouseover.
status:         idea    # TODO: enums?
created:        2026    # the year work began/date of repo's creation
sunset:         2026    # Leave blank for active development, or make a call on 
                        # when I stopped working on / maintaining this project.
source_code:    https://github.com/oliverandcode/repo_name
live_demo:      https://live-demo-link-if-applicable.vercel.app/
tech_stack:     [Node.js, Nest.js, PostgreSQL, Apollo GraphQL, Prisma, Pothos, React Native]
more_markdown:  |
    If at some point I need additional markdown sections, distinct from the 
    description (e.g. "Roadblocks" or "Why I chose this tech stack" perhaps), 
    use a YAML blcock scalar (`|`) to create the section in the project file's 
    frontmatter, and pass it through Jekyll's built-in `markdownify` filter:

    {% raw %}
    ```liquid
    <!-- in _layouts/project.html -->
    <div class="roadblocks">
        {{ page.roadblocks | markdownify }}
    </div>
    ```
    {% endraw %}
---

## Description Heading

Here is the first paragraph of the description. 

Here is the second paragraph of the description, with a [hyperlink](https://duckduckgo.com/) 
to DuckDuckGo. 


Status should be one of the following:

*   **idea:**       Do not include "future projects" in the main projects 
                    section, but maybe a pinned blog post (or mini-wiki?) can 
                    track these, and I can keep their info in _projects/_drafts?

*   **roadmap:**    If I have a detailed enough roadmap it might be worth 
                    sharing. Include roadmaps for further along projects too. 

*   **scaffold:**   Core codebase, basic infrastructure/backend, early stages.

*   **polish:**     Final touches, building out test suite (unit/integration, 
                    end-to-end) and identifying critical functions and edge 
                    cases -- functional, interactive code, but not deployed -- 
                    must clone repo and run locally.

*   **active:**     Live deployed apps, interactive, can click around.

*   **archived:**   Projects that used to be active but I have stopped 
                    maintaining them. Link to repo. Screenshots if available.

*   **abandoned:**  Do not include on main project_list page, but set status to 
                    abandoned to hide the page from public view / search engines.

Here's a sample codeblock for styling status badges:

{% raw %}
```css
.status-badge {
  display: inline-block;
  padding: 0.2rem 0.6rem;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 999px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.status-idea        { background: #ffd8f6; color: #ff72de; } /* not visible except on local dashboard -- pink */
.status-roadmap     { background: #f7f2be; color: #fef267; } /* not visible except on local dashboard -- yellow */
.status-scaffold    { background: #ffce92; color: #ff8c00; } /* orange ("under construction!") */
.status-polish      { background: #95dff8; color: #1ac1f9; } /* blue */
.status-completed   { background: #dcfce7; color: #166534; } /* green (means "go") */
.status-archived    { background: #f3f4f6; color: #374151; } /* gray (signals "inactive") */
.status-abandoned   { background: #cb8787; color: #991b1b; } /* not visible except on local dashboard -- red ("do not enter") */
```
{% endraw %}
