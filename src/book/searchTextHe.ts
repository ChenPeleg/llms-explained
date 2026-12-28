/** All pages in one download. The query keeps them apart from single pages. */
export default import.meta.glob<string>('../content/he/**/*.md', {
    query: '?raw&search',
    import: 'default',
    eager: true,
});
