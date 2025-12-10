# ICPC Cheatsheet (TDR - Two-column Document Reference)

A comprehensive quick-reference guide for competitive programming, containing compact pages for common algorithmic and programming contest topics.

## Overview

This project generates a professional two-column PDF reference document from markdown source files. It's designed to be a portable, quick-access resource for ICPC (International Collegiate Programming Contest) competitors and other competitive programmers.

## Contents

The cheatsheet covers 23 essential topics including:

- **Graph Algorithms**: Bellman-Ford, Dijkstra, Topological Sort
- **Data Structures**: Disjoint Set Union (DSU), Fenwick Tree, Segment Tree (Static & Dynamic), Sparse Table, Trie, Suffix Automaton
- **String Algorithms**: KMP, Pattern Matching
- **Optimization Techniques**: Knapsack, LIS (Longest Increasing Subsequence), SOS DP (Sum over Subsets), Mo's Algorithm
- **Utilities**: Bit manipulation (bitset), Hashing, Union Intervals, Radix Sort, Output Precision, Useful Math

For the complete list, see [Table of Contents](./md/00_TOC.md).

## Project Structure

```
TDR/
├── md/                          # Markdown source files
│   ├── 00_TOC.md               # Table of contents
│   ├── topic_*.md              # Individual topic files
│   └── TRD_topics_index.md      # Topics index
├── scripts/                     # Build scripts
│   ├── build_trd_js.js        # Main build script
│   └── package.json            # Node.js dependencies
├── .gitignore
└── README.md                    # This file
```

## Requirements

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/KonstantinBobrovski/ICPC-Cheatsheet.git
cd TDR
```

2. Install dependencies:
```bash
cd scripts
npm install
```

## Building the PDF

To build the complete TDR PDF document:

```bash
cd scripts
npm run build
```

This will:
1. Process all markdown files from the `md/` directory
2. Apply syntax highlighting to code examples
3. Generate a two-column PDF layout
4. Output the final PDF document

To build without automatically opening the PDF:
```bash
npm run build:no-run
```

## Dependencies

- **[marked](https://marked.js.org/)** - Markdown parser
- **[highlight.js](https://highlightjs.org/)** - Syntax highlighting for code blocks
- **[Puppeteer](https://pptr.dev/)** - Headless Chrome for PDF generation

## Features

- 📄 **Two-column layout** for compact, printer-friendly format
- 🎨 **Syntax highlighting** for all code examples
- 📚 **Modular topics** - Easy to add new topics or modify existing ones
- 🚀 **Quick reference** - Optimized for fast lookup during contests
- 🔍 **Cross-referenced** - Well-organized table of contents

## Usage Tips

- Keep the generated PDF accessible during practice and contests
- Topics are ordered by frequency of use in typical ICPC contests
- Code snippets are meant as quick reminders, not complete implementations
- Customize topics as needed for your specific needs

## Contributing

To add or modify topics:

1. Create or edit a markdown file in the `md/` directory following the naming pattern `topic_*.md`
2. Update `00_TOC.md` with the new topic
3. Run `npm run build` to generate the updated PDF

## License

This project is maintained by KonstantinBobrovski. Feel free to fork and adapt for your own use.

## Support

For issues, questions, or contributions, please visit the [GitHub repository](https://github.com/KonstantinBobrovski/ICPC-Cheatsheet).

---

**Last Updated**: December 2025  
**Version**: 1.0.0
