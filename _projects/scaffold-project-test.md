---
title:          Scaffold Project
image:          placeholder.jpg
summary:        A project I am actively building. The core codebase and infrastructure already exist.
status:         scaffold
created:        2026
sunset:         # blank: active development
source_code:    https://github.com/oliverandcode/repo_name
live_demo:      # N/A
tech_stack:     [Python, Streamlit]
---

## What We Have So Far

Description of the project architecture

## Next Steps

Crawl: description

Walk: description

Run: description

MVP: description

## Misc

This project SHOULD be visible and searchable! It's in the early stages, but it's worth showing. 

Can adjust this setting later in config.hidden_statuses:

```yaml
hidden_statuses:
  - idea
  - roadmap
  - archived
  - abandoned
```

Just add `- scaffold`!


{% raw %}
```liquid
{% assign visible_projects = site.projects | where_exp: "p", "p.status != 'idea' and p.status != 'roadmap' and p.status != 'scaffold' and p.status != 'archived' and p.status != 'abandoned'" %}
```
{% endraw %}


Bullet list:
* bullet one:   explanation
* bullet two:   explanation
* bullet three: explanation
