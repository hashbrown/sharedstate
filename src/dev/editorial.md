## Markdown article example

This example shows how Markdown renders in the Words In Order article layout.

An editorial page needs room for a thought to settle. This paragraph contains **strong emphasis**, *emphasis*, ~~a revision~~, and inline code such as `getPosts()`. A [reference link] points to the writing index.

This second paragraph tests the gap between consecutive paragraphs. It also includes a footnote.[^measure]

### Lists

- A first item with enough detail to wrap when the viewport narrows.
  1. A nested ordered item.
  2. Another ordered item.
     - A third level with an unordered marker.
- A sibling with a second paragraph.

  This paragraph belongs to the list item.

3. An ordered list that starts at three.
4. A second item.

- [x] Markdown rendered by Astro
- [ ] Editorial styles under review

### Blockquotes

> The useful measure is the one that makes the next line easy to find.
>
> A second paragraph tests the rhythm inside the quotation.
>
> > A nested quotation tests indentation.

### Code and wrapping

A long link should stay inside the reading column even when it contains an uninterrupted slug.

<https://example.com/notes/thisisadeliberatelyunbrokenslugforcheckingeditoriallayoutatnarrowviewportwidths>

```ts
const review = {
  width: "narrow",
  filename: "this-is-a-deliberately-long-source-line-that-should-scroll-inside-the-code-block-without-widening-the-page.ts",
};
```

### Tables

| Content | Behavior | What to check |
| --- | --- | --- |
| Plain text | Wrap | The reading column stays inside the site margins. |
| `longColumnIdentifierWithoutSpaces` | Wrap | Cell content remains visible at narrow widths. |
| Numeric value | 42 | Headers stay associated with their columns. |

#### Images and figures

![A two-by-two grid for mental models](/images/eli5/mental-models-2x2.svg)

##### Captions

<figure>
  <img src="/images/eli5/mental-models-2x2.svg" alt="A grid organized by where a mental model lives and whether you choose to use it" width="600" height="480" loading="lazy">
  <figcaption>The Mental Models map groups tools by where they live and whether you use them on purpose. The four quadrants organize the articles in the series.</figcaption>
</figure>

###### Final heading level

Use deeper headings only where the article structure calls for them.

---

The rule separates this closing paragraph from the preceding section.

[^measure]: A reading measure describes the width of a line of text. Follow the return link to jump back.

[reference link]: /words/
