/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit this file to update your links, contact details, skill proficiency
 * levels, projects, screenshots, GitHub repos, and learning timeline.
 *
 * Honesty guidelines built in:
 * - No fake metrics, testimonials, certificates, or fabricated results.
 * - Replace every [Your ...] placeholder before publishing.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Ahmed Khaled',
    initials: 'AK',
    title: 'Aspiring Data Analyst',
    field: 'Data Analytics & Business Intelligence',
    headline: 'Turning Data Into Meaningful Insights.',
    tagline: 'Focused on structured analysis, clean datasets, and clear visual storytelling.',
    location: '[Your City, Country]',
    availability: 'Open to Internships, Junior Roles & Freelance',
    email: '[Your Email]',
    emailHref: 'mailto:your.email@example.com', // Replace with mailto:your-real-email@domain.com
    linkedin: '[Your LinkedIn URL]',
    linkedinHref: '#', // Replace with https://www.linkedin.com/in/your-handle
    github: 'github.com/ahmedkhp51-lang',
    githubHref: 'https://github.com/ahmedkhp51-lang',
    // Optional: set a Formspree / Web3Forms endpoint to enable live email submission
    formEndpoint: ''
  },

  /* Skills & Technologies
   * Adjust `levelLabel` and `levelScore` (1 to 4) honestly to reflect your exact experience.
   * 1 = Foundational / Beginning
   * 2 = Actively Building
   * 3 = Working Knowledge
   * 4 = Strong Comfort (use only when genuinely confident)
   */
  skills: [
    {
      id: 'excel',
      name: 'Microsoft Excel',
      category: 'bi',
      categoryLabel: 'BI & Spreadsheets',
      icon: 'table',
      levelLabel: 'Editable Level',
      levelScore: 2,
      description: 'Organizing structured spreadsheets, writing formulas, building Pivot Tables, and summarizing tabular business data.',
      topics: ['Pivot Tables', 'Lookups (XLOOKUP/INDEX-MATCH)', 'Data Formatting', 'Basic Dashboards']
    },
    {
      id: 'sql',
      name: 'SQL / T-SQL',
      category: 'code',
      categoryLabel: 'Query & Code',
      icon: 'database',
      levelLabel: 'Editable Level',
      levelScore: 2,
      description: 'Querying relational databases to filter, join, aggregate, and prepare structured data for reporting and analysis.',
      topics: ['SELECT & Filtering', 'JOINs & GROUP BY', 'Subqueries & CTEs', 'T-SQL Basics']
    },
    {
      id: 'python',
      name: 'Python',
      category: 'code',
      categoryLabel: 'Query & Code',
      icon: 'code',
      levelLabel: 'Editable Level',
      levelScore: 2,
      description: 'Using Python scripts and notebooks for repeatable data workflows, basic automation, and structured problem solving.',
      topics: ['Data Types & Control Flow', 'Functions', 'Jupyter Notebooks', 'File Handling (CSV/Excel)']
    },
    {
      id: 'pandas',
      name: 'Pandas',
      category: 'code',
      categoryLabel: 'Query & Code',
      icon: 'layers',
      levelLabel: 'Editable Level',
      levelScore: 2,
      description: 'Loading, inspecting, reshaping, grouping, and transforming DataFrames to answer analytical questions.',
      topics: ['DataFrames & Series', 'GroupBy & Aggregations', 'Merge & Concat', 'Missing Value Handling']
    },
    {
      id: 'numpy',
      name: 'NumPy',
      category: 'code',
      categoryLabel: 'Query & Code',
      icon: 'grid',
      levelLabel: 'Editable Level',
      levelScore: 1,
      description: 'Working with numerical arrays, vectorized operations, and summary statistics as a foundation for Python analytics.',
      topics: ['N-Dimensional Arrays', 'Indexing & Slicing', 'Descriptive Math', 'Vectorized Operations']
    },
    {
      id: 'powerbi',
      name: 'Power BI',
      category: 'bi',
      categoryLabel: 'BI & Visualization',
      icon: 'chartBar',
      levelLabel: 'Editable Level',
      levelScore: 2,
      description: 'Connecting cleaned tables, building basic data models, and designing clear interactive reports for decision makers.',
      topics: ['Power Query', 'Basic Data Modeling', 'Visual Layout', 'Slicers & Filters']
    },
    {
      id: 'data-cleaning',
      name: 'Data Cleaning',
      category: 'methods',
      categoryLabel: 'Core Methods',
      icon: 'sparkles',
      levelLabel: 'Editable Level',
      levelScore: 2,
      description: 'Identifying duplicates, inconsistent formatting, outliers, and missing values to improve dataset reliability before analysis.',
      topics: ['Deduplication', 'Type Standardization', 'Null Audit', 'Validation Checks']
    },
    {
      id: 'data-viz',
      name: 'Data Visualization',
      category: 'bi',
      categoryLabel: 'BI & Visualization',
      icon: 'trendingUp',
      levelLabel: 'Editable Level',
      levelScore: 2,
      description: 'Choosing appropriate chart types, reducing visual clutter, and highlighting takeaways clearly for non-technical readers.',
      topics: ['Chart Selection', 'Visual Hierarchy', 'Color Restraint', 'Insight Annotations']
    },
    {
      id: 'eda',
      name: 'Exploratory Data Analysis',
      category: 'methods',
      categoryLabel: 'Core Methods',
      icon: 'search',
      levelLabel: 'Editable Level',
      levelScore: 2,
      description: 'Examining distributions, segment comparisons, trends, and relationships to surface hypotheses and guide deeper inquiry.',
      topics: ['Summary Statistics', 'Distributions', 'Segmentation', 'Pattern Discovery']
    }
  ],

  /* Featured Projects (Editable Templates — NO fake completed work or invented results)
   * status options: 'planned' | 'in-progress' | 'completed'
   * Replace each template once you finish a real analysis on a public or client dataset.
   */
  projects: [
    {
      id: 'retail-sales-template',
      title: 'Retail Sales & Margin Analysis',
      status: 'planned',
      statusLabel: 'Template · Planned',
      previewType: 'bars-line',
      description: 'End-to-end case study template designed to evaluate sales performance, regional trends, and product-level profitability from raw transactional records.',
      businessProblem: '[Replace with the specific business question — e.g., identifying underperforming product categories or seasonal revenue shifts.]',
      tools: ['Microsoft Excel', 'SQL / T-SQL', 'Power BI'],
      keyInsights: '[Add 2–4 verified findings once your dataset analysis is complete. Leave blank until validated.]',
      githubUrl: '#',
      githubLabel: 'GitHub Repo [Placeholder]',
      methodology: [
        'Import and audit raw order records for missing fields, duplicates, and inconsistent date formats.',
        'Aggregate revenue, order volume, and margin metrics by region, category, and time period.',
        'Build an executive-ready interactive report with filters for segment drill-downs.',
        'Document assumptions, limitations, and clear recommendations in the repository README.'
      ]
    },
    {
      id: 'customer-churn-template',
      title: 'Customer Churn Exploratory Study',
      status: 'planned',
      statusLabel: 'Template · Planned',
      previewType: 'donut-trend',
      description: 'Structured Python notebook template for cleaning customer account records, comparing retained vs. churned segments, and visualizing key patterns.',
      businessProblem: '[Replace with the problem statement — e.g., understanding which customer segments show elevated cancellation risk.]',
      tools: ['Python', 'Pandas', 'NumPy', 'EDA'],
      keyInsights: '[Add verified statistical observations and segment differences after running your EDA notebook.]',
      githubUrl: '#',
      githubLabel: 'GitHub Repo [Placeholder]',
      methodology: [
        'Profile column types, class balance, and missing values using Pandas.',
        'Clean categorical inconsistencies and prepare derived tenure or usage bands.',
        'Compare distributions across retained and churned cohorts with clear visualizations.',
        'Summarize testable hypotheses for retention teams without overstating causation.'
      ]
    },
    {
      id: 'sql-ecommerce-template',
      title: 'SQL E-Commerce Funnel Audit',
      status: 'in-progress',
      statusLabel: 'Template · Editable Slot',
      previewType: 'funnel',
      description: 'Query-focused project placeholder showcasing clean, well-commented T-SQL scripts for cohort metrics, repeat purchases, and stage conversion tracking.',
      businessProblem: '[Replace with your target question — e.g., measuring where users drop off between product view, cart, and completed order.]',
      tools: ['SQL / T-SQL', 'Data Cleaning', 'Data Visualization'],
      keyInsights: '[Add real conversion ratios and verified bottlenecks after querying your chosen dataset.]',
      githubUrl: '#',
      githubLabel: 'GitHub Repo [Placeholder]',
      methodology: [
        'Structure relational tables and document primary/foreign key relationships.',
        'Write readable CTEs and window functions for stage-by-stage progression metrics.',
        'Cross-check edge cases such as canceled orders, refunds, and guest checkouts.',
        'Present query outputs alongside concise visual charts and commentary.'
      ]
    },
    {
      id: 'operations-kpi-template',
      title: 'Custom Portfolio Case Study Slot',
      status: 'planned',
      statusLabel: 'Template · Open Slot',
      previewType: 'scatter-bars',
      description: 'Reserved slot for your next freelance engagement, internship task, or public dataset deep dive — ready to swap in with screenshots and live links.',
      businessProblem: '[Describe the operational or stakeholder question you solved and why it mattered.]',
      tools: ['Excel', 'Python', 'Power BI'],
      keyInsights: '[List concise, evidence-backed findings with clear denominators and timeframes.]',
      githubUrl: '#',
      githubLabel: 'GitHub Repo [Placeholder]',
      methodology: [
        'Define clear evaluation scope and stakeholder questions before touching the data.',
        'Clean and document every transformation step for reproducibility.',
        'Select clear charts that highlight the primary takeaway without clutter.',
        'Link directly to your public notebook, PBIX screenshot, or live demo.'
      ]
    }
  ],

  /* Learning Journey Timeline (No invented dates, certificates, or employers) */
  journey: [
    {
      phase: 'Phase 01',
      dateLabel: '[Editable Date]',
      title: 'Spreadsheet Foundations & Structured Thinking',
      description: 'Started building analytical habits with Microsoft Excel — learning how to organize clean tables, apply formulas accurately, summarize data with Pivot Tables, and ask better business questions.',
      topics: ['Microsoft Excel', 'Pivot Tables', 'Formulas & Lookups'],
      isCurrent: false
    },
    {
      phase: 'Phase 02',
      dateLabel: '[Editable Date]',
      title: 'Relational Data & SQL / T-SQL Querying',
      description: 'Moved from flat files to relational databases to extract, join, filter, and aggregate larger datasets cleanly using structured, readable SQL and T-SQL queries.',
      topics: ['SQL / T-SQL', 'JOINs & Aggregations', 'Data Modeling Basics'],
      isCurrent: false
    },
    {
      phase: 'Phase 03',
      dateLabel: '[Editable Date]',
      title: 'Python Analytics with Pandas & NumPy',
      description: 'Expanded into programmatic analysis using Python notebooks — focusing on repeatable data cleaning, DataFrame manipulation with Pandas, and numerical foundations with NumPy.',
      topics: ['Python', 'Pandas', 'NumPy', 'Data Cleaning'],
      isCurrent: false
    },
    {
      phase: 'Phase 04',
      dateLabel: '[Editable Date]',
      title: 'Exploratory Analysis & Visual Communication',
      description: 'Practicing how to translate raw tables into clear exploratory insights and clean Power BI dashboards designed around stakeholder readability rather than chart clutter.',
      topics: ['EDA', 'Power BI', 'Data Visualization'],
      isCurrent: false
    },
    {
      phase: 'Phase 05',
      dateLabel: 'Current Focus',
      title: 'Building Real Projects & Seeking Opportunities',
      description: 'Currently documenting end-to-end portfolio case studies and looking to contribute as an intern, junior Data Analyst, or freelance collaborator while continuing to sharpen technical depth.',
      topics: ['Portfolio Projects', 'Open to Work', 'Continuous Learning'],
      isCurrent: true
    }
  ]
};
