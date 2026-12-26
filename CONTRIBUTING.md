# Contributing to Devlup Labs

Find the closest topic in the [category list](./README.md). Each folder's `README.md` acts as its reading list. Keep the link, description, and prerequisites together on one page so readers can browse easily.

## 1. Choose a category

* **Whole platforms:** Add websites that cover many topics (like `roadmap.sh`) to [Learning platforms](./learning-platforms/README.md).
* **Specific topics:** Add individual courses, articles, and roadmaps to their matching topic folder (for example, put the `roadmap.sh` backend roadmap in [Web development](./web-development/README.md)).

## 2. Add a link

1. **Check for duplicates:** Search the repo for the title, URL, or video ID first.
2. **Verify the link:** Open the link to make sure it works. Note if it requires a sign-in, subscription, or special permission.
3. **Format the entry:** Add a bullet under the right heading using `- [Resource Title](URL) - A brief description of what it is about or what is best about it.` 
## 3. Upload books, notes, or files

Only upload files you created or have permission to share. For copyrighted books, link to the official publisher or an authorized page instead. Always include the author and license details for uploaded files.

* **File naming:** Use lowercase letters with hyphens (e.g., `scaling-apis.pdf`) and place the file directly inside the topic folder next to its `README.md`:

```text
system-design/
├── README.md
└── scaling-apis.pdf
```

* **Listing the file:** Link the uploaded file under the matching heading (like **Books**) in [System design](./system-design/README.md):

```markdown
- [Scaling APIs](./scaling-apis.pdf) - A. Rao explains how to choose a caching strategy for a growing API (PDF, CC BY 4.0).
```

* **Notes & guides:** Use this same method for slides, diagrams, and Markdown notes. Keep short tips inline. For a standalone Markdown guide, include a title, prerequisites, and a worked example, then link it in both the category `README.md` and the root Table of Contents.

## 4. Start a new category

1. Create a lowercase folder (e.g., `data-engineering/`) with a `README.md`.
2. Inside that `README.md`, add a title, a back-link to `../README.md`, and your first resource.
3. The website lists new categories under **Learn** using the first `# Title`. For a directory of tools, channels or other collections, put `<!-- category: Explore -->` above the title to list it under **Explore** instead.
4. The website adds the category to its homepage automatically. Add a link such as `./data-engineering/README.md` with a short summary to the root README so GitHub readers can find it too.

## 5. Submit a pull request

1. Fork the repo, create a new branch, and commit the updated `README.md` along with any new files.
2. Preview your changes and click every new link to confirm it works.
3. Open a Pull Request listing the target audience, prerequisites, and any file permissions.
4. Fix any broken links flagged by the automated link checker before merging.
