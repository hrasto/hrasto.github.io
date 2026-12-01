// Test the tag filtering logic
const testCases = [
    {
        description: "Filter by 'research' tag",
        filterTag: "research",
        posts: [
            { title: "Post 1", tags: "all|research|first author publication", expected: true },
            { title: "Post 2", tags: "all|sports", expected: false },
            { title: "Post 3", tags: "all|research", expected: true },
        ]
    },
    {
        description: "Filter by 'first author publication' tag (multi-word)",
        filterTag: "first author publication",
        posts: [
            { title: "Post 1", tags: "all|research|first author publication", expected: true },
            { title: "Post 2", tags: "all|research", expected: false },
            { title: "Post 3", tags: "all|research|first author publication", expected: true },
        ]
    },
    {
        description: "Filter by 'all' tag (show everything)",
        filterTag: "all",
        posts: [
            { title: "Post 1", tags: "all|research", expected: true },
            { title: "Post 2", tags: "all|sports", expected: true },
            { title: "Post 3", tags: "all|research|first author publication", expected: true },
        ]
    },
    {
        description: "Filter by 'sports' tag",
        filterTag: "sports",
        posts: [
            { title: "Post 1", tags: "all|research", expected: false },
            { title: "Post 2", tags: "all|sports", expected: true },
            { title: "Post 3", tags: "all|research|first author publication", expected: false },
        ]
    }
];

function filterPosts(posts, filterTag) {
    const results = [];
    posts.forEach(post => {
        const tagList = post.tags.split('|');
        const isVisible = (filterTag === 'all' || tagList.includes(filterTag));
        results.push({
            title: post.title,
            tags: post.tags,
            isVisible: isVisible,
            matches: isVisible === post.expected
        });
    });
    return results;
}

console.log("=== Tag Filtering Logic Test ===\n");

let allPassed = true;
testCases.forEach((testCase, index) => {
    console.log(`Test ${index + 1}: ${testCase.description}`);
    console.log(`Filter tag: "${testCase.filterTag}"\n`);
    
    const results = filterPosts(testCase.posts, testCase.filterTag);
    results.forEach(result => {
        const status = result.matches ? "✓" : "✗";
        console.log(`  ${status} ${result.title}`);
        console.log(`    Tags: "${result.tags}"`);
        console.log(`    Visible: ${result.isVisible} (expected: ${result.expected})`);
        if (!result.matches) allPassed = false;
    });
    console.log("");
});

if (allPassed) {
    console.log("=== All tests passed! ===");
    process.exit(0);
} else {
    console.log("=== Some tests failed! ===");
    process.exit(1);
}
