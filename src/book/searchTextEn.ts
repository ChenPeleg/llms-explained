/** All pages in one download. The query keeps them apart from single pages. */
export default import.meta.glob<string>('../content/en/**/*.md', {
    query: '?raw&search',
    import: 'default',
    eager: true,
});
