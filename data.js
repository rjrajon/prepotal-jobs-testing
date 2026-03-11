const APP_DATA = {
    jobs: [
        { id: 1, title: 'Frontend Developer', company: 'TechNova', type: 'Full-time', location: 'Remote', salary: '$80k - $120k', tag: 'Web Dev' },
        { id: 2, title: 'Data Scientist', company: 'DataFlow', type: 'Full-time', location: 'New York', salary: '$100k - $150k', tag: 'AI/ML' },
        { id: 3, title: 'Software Engineer', company: 'CloudScale', type: 'Contract', location: 'Austin, TX', salary: '$90k - $130k', tag: 'Backend' },
        { id: 4, title: 'UI/UX Designer', company: 'CreativePulse', type: 'Full-time', location: 'Remote', salary: '$70k - $110k', tag: 'Design' }
    ],
    prep: {
        aptitude: [
            { id: 1, topic: 'Quantitative Aptitude', content: 'Focus on Ratio/Proportion, Profit/Loss, and Time/Work problems.', problems: 15 },
            { id: 2, topic: 'Logical Reasoning', content: 'Practice syllogisms, blood relations, and pattern sequence.', problems: 10 }
        ],
        dsa: [
            { id: 1, topic: 'Arrays & Strings', content: 'Basics of sliding window and two-pointer approach.', problems: 25 },
            { id: 2, topic: 'Linked Lists', content: 'Reversals, Floyd Cycle detection, and merging.', problems: 12 }
        ],
        technical: [
            { id: 1, topic: 'Operating Systems', content: 'Processes, Threads, Deadlocks, and Paging.', problems: 0 },
            { id: 2, topic: 'Database Mgmt', content: 'SQL Queries, Indexing, and Normalization.', problems: 0 }
        ],
        hr: [
            { id: 1, topic: 'Self Introduction', content: 'Briefly mention experience, skills, and goals.', problems: 0 },
            { id: 2, topic: 'Behavioral Questions', content: 'STAR method explanation.', problems: 0 }
        ]
    },
    companies: [
        { name: 'Google', pattern: 'Online Test -> Technical Rounds -> HR', syllabus: 'DS, Algo, System Design', eligibility: 'CGPA > 7.5' },
        { name: 'Amazon', pattern: 'OA (Coding) -> LP Rounds -> Bar Raiser', syllabus: 'DSA, Leadership Principles', eligibility: 'No Active Backlogs' },
        { name: 'Microsoft', pattern: 'Codility -> Technical -> HR', syllabus: 'DSA, OS, Networking', eligibility: 'Open to all' }
    ],
    dsaSheet: [
        { topic: 'Array', name: 'Two Sum', link: 'https://leetcode.com/problems/two-sum/', status: 'solved' },
        { topic: 'Array', name: 'Reverse String', link: 'https://leetcode.com/problems/reverse-string/', status: 'solved' },
        { topic: 'Linked List', name: 'Merge Two Lists', link: 'https://leetcode.com/problems/merge-two-sorted-lists/', status: 'pending' },
        { topic: 'Linked List', name: 'Reverse Linked List', link: 'https://leetcode.com/problems/reverse-linked-list/', status: 'pending' },
        { topic: 'String', name: 'Valid Anagram', link: 'https://leetcode.com/problems/valid-anagram/', status: 'solved' },
        { topic: 'Dp', name: 'Climbing Stairs', link: 'https://leetcode.com/problems/climbing-stairs/', status: 'pending' }
    ]
};
// Export removed for file:// compatibility. APP_DATA is now global.
