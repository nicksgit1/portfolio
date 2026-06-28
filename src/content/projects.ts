export type Project = {
  slug: string;
  title: string;
  summary: string;
  /** Problem → approach → result. The case-study body, in order. */
  caseStudy: {
    problem: string;
    approach: string;
    result: string;
  };
  stack: string[];
  links: {
    repo?: string;
    /** Separate backend/API repo, for projects split across repos. */
    api?: string;
    live?: string;
    /** App store listings, for projects shipped as mobile apps. */
    ios?: string;
    android?: string;
  };
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "cms-mdct-suite",
    title: "CMS MDCT reporting suite",
    summary:
      "A suite of seven open-source applications that every US state and territory uses to submit Medicaid and CHIP program data to the Centers for Medicare & Medicaid Services (CMS). I've worked on it since inception in 2022. First as an software engineer, then a senior software engineer, and now a Director of Engineering.",
    caseStudy: {
      problem:
        "CMS collects complex program data from all 50 states and several territories. The legacy intake processes were built on Excel sheets that couldn't validate data on submission, couldn't feed downstream analysts reliably, and couldn't keep up with reporting structures that change every year. CMS needed purpose-built collection tools that state administrators could actually use and that could evolve without a rebuild each reporting cycle.",
      approach:
        "The suite is built around form-driven React + TypeScript applications connected to an AWS (Lambda, DynamoDB, S3, Cognito) backend, all deployed with CDK through GitHub Actions across three environments. Every report is defined as a versioned JSON form template, so new report structures ship as data rather than code, with yup validation schemas enforced on both client and server and immutable field IDs serving as a stable contract for downstream analysts. Report metadata lives in DynamoDB while large form payloads live in S3 to ensure we can tackle forms of any size. Any data changes stream over Kafka to CMS's analytics platform. All of this ensures that we can tackle the ever increasing scope and needs of CMS' analytics collection.",
      result:
        "All seven applications are live in production serving state administrators in every US state and territory. These applications can process over 2000 reports per application each cycle and I've been fortunate enough to watch and build our team from 14 to over 30 people since launch. And I've grown with it! 285 commits across four of the repos, a code reviewer across the suite since the start, maintainer of CARTS as a senior engineer, and since October 2025, a Director of Engineering with six direct reports working to maintain three of the applications.",
    },
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "DynamoDB",
      "S3",
      "AWS CDK",
      "Kafka",
      "Jest",
      "Playwright",
    ],
    links: {
      repo: "https://github.com/Enterprise-CMCS/macpro-mdct-mcr",
    },
    featured: true,
  },
  {
    slug: "myrutgers-portal",
    title: "myRutgers portal and mobile app",
    summary:
      "The next-generation student portal for Rutgers University. A React web app and Flutter mobile app serving 200,000+ users per month across four campuses. I joined as senior engineer to get the project on track and out the door, leading a team of eight student developers.",
    caseStudy: {
      problem:
        "myRutgers is the front door to university life for Rutgers students and employees. Registration, paychecks, benefits, alerts, campus services are just some of the features those very same users need access to on a daily bases. The legacy uPortal-based site couldn't deliver the personalized, mobile-first experience students expected, and the rebuild — React on web, Flutter on mobile, a Spring Boot API bridging old and new backend services — was underway but struggling to ship. There were no automated tests, releases were manual, and the team, composed largely of part-time student developers, was building without direct input from the students they were building for.",
      approach:
        "The architecture was already chosen, so my job was to make it shippable. I came in as lead developer and began interfacing with the students, student developers, and faculty alike to find what practices the project was missing. I introduced automated testing where there had been none, replaced manual Xcode and Play Console uploads with CI/CD through GitHub Actions and Fastlane, and started surveying students so feature decisions traced back to actual needs rather than assumptions. I built out documentation in Confluence and a Next.js docs site so a rotating student team could onboard without tribal knowledge. Day to day I was the lead reviewer across the codebases, mentoring eight student developers and coordinating with the other engineers from onboarding through production releases.",
      result:
        "The project was able to get back on track and the portal shipped and runs today! The website serves over 200,000+ monthly users across Rutgers' four campuses, with the mobile app live on both stores. And the practices I helped introduce stuck: automated deployments, survey actual students to understand what they actually need, and documentation to help our student developers.",
    },
    stack: [
      "React",
      "Flutter",
      "Dart",
      "Java",
      "Spring Boot",
      "Firebase",
      "GitHub Actions",
      "Fastlane",
    ],
    links: {
      live: "https://my.rutgers.edu/",
      ios: "https://apps.apple.com/us/app/myrutgers/id1564303921",
    },
    featured: true,
  },
  {
    slug: "msu-mobile-app",
    title: "MSU Mobile app",
    summary:
      "The official Michigan State University app offering campus maps, courses, grades, dining, and bus routes for one of the largest universities in the US. I was the lead designer and a mobile developer on the four-person team that built and launched it.",
    caseStudy: {
      problem:
        "Michigan State serves a campus community of over 100,000 students, staff, and faculty across a 5,200-acre campus, and in 2017 had no modern official mobile app. Information students needed daily such as class schedules, grades, dining menus, bus arrivals, and campus navigation were scattered across multiple websites. The university needed a single, fast, native experience that could survive the load spikes of a Big Ten campus: the first day of classes, move-in week, game days.",
      approach:
        "I led the mobile apps design and worked as one of the mobile developers. I interviewed students about how they actually navigated campus life, turned those findings into design case studies, and iterated mockups with Sketch before we committed to building a screen. On the engineering side, we built fully native clients in Swift and Kotlin rather than a cross-platform wrapper to ensure users had as little barrier to entry as possible. We wanted students on the first day of school to not fiddle with how to get to their schedule, but to intuitively know where to find it. Both clients speak GraphQL to a Ruby on Rails backend, chosen so each screen fetches exactly the data it needs — a meaningful saving on campus networks and a contract that let iOS and Android evolve independently.",
      result:
        "The app launched to the full campus community of 100,000+ students and staff and sustained over 8,000 concurrent users at peak. It remains MSU's official app on both stores today, eight years later. The architecture we laid down is still shipping releases. Building it taught me the discipline I'd carry forward: research before design, always talk to the users to ensure their needs are met, design the API contract first, and treat peak load as the requirement, not the edge case.",
    },
    stack: ["Swift", "Kotlin", "GraphQL", "Ruby on Rails"],
    links: {
      live: "https://mobile.msu.edu/",
      ios: "https://apps.apple.com/us/app/michigan-state-university/id1356578108",
      android:
        "https://play.google.com/store/apps/details?id=edu.msu.msumobile",
    },
    featured: true,
  },
  {
    slug: "msu-campus-maps",
    title: "MSU campus maps",
    summary:
      "The official campus map for Michigan State University. Built as a PHP and JavaScript web app, it features an interactive map of every building, parking lot, and bus route on one of the largest campuses in the US. I rewrote it from the ground up as a student engineer, and it's still in production at maps.msu.edu more than nine years later.",
    caseStudy: {
      problem:
        "MSU's campus covers 5,200 acres and hundreds of buildings, and the existing campus map wasn't built for how people actually arrived at it: on a phone, mid-walk looking for a building, a visitor parking lot, or a detour around construction. The university needed a map that worked on any device, met accessibility standards, and could be maintained as campus changed without a redesign each time.",
      approach:
        "I rebuilt the site from scratch in PHP, JavaScript, and MySQL. The landing page helps users find printable maps and helpful information on getting around campus, but the core of the rebuild was the interactive map. Searchable buildings and parking with shareable deep links, so students and staff could link directly to a location. I introduced responsive design, optimized the site for SEO, and ran accessibility reviews to hold it to WCAG AA.",
      result:
        "The site runs today at maps.msu.edu, serving over 8,000 hits a day at peak. Its crazy to think how the literal first project I every started coding is still live and well. Going back today I'd overhaul everything and introduce a framework like React, add an automated test suite, introduce CI/CD, and reach out to students and devs to what features they'd like to improve/see next. These are the same practices I now expect of my own teams.",
    },
    stack: ["PHP", "JavaScript", "MySQL", "HTML/CSS"],
    links: {
      live: "https://maps.msu.edu/",
    },
    featured: true,
  },
  {
    slug: "msu-search-services",
    title: "MSU search services",
    summary:
      "The search engine for Michigan State University. Built in AngularJS with a PHP backend, it features an internal search engine, people directory, and an A–Z index helping students and faculty find what they need across 5,000+ web pages. Averaging over 400,000 sessions per month. I helped build and maintain the application as a student software engineer.",
    caseStudy: {
      problem:
        "Search is how most people navigate a university the size of MSU: find a person, a department, a page across hundreds of independently run sites. The original website pre-dated responsive design and modern accessibility standards, and it needed continuous updates to stay accurate, fast, and usable on the phones most visitors were now arriving on.",
      approach:
        "I helped support the application and its where I truly learned to work in production code I didn't write. The site itself was built on AngularJS (Angular 1) with PHP behind it. More role was to update and restyle the applcation, help optimize it for SEO, and ensure we met WCAG AA compliance.",
      result:
        "The website handled over 400,000 sessions per month and is still live today! The work was my proving ground: Search and Maps are what landed me the spot on the MSU mobile app team, and the accessibility habits I built here became a standard I've carried through every project since - including the federal WCAG compliance work on the CMS suite!",
    },
    stack: ["AngularJS", "PHP", "JavaScript", "MySQL", "HTML/CSS"],
    links: {
      live: "https://search.msu.edu/",
    },
    featured: false,
  },
  {
    slug: "grocery-shopping-app",
    title: "Grocery shopping app",
    summary:
      "A proof of concept grocery storefront recreated from a designer's concept on Behanced and brought to life with a React front-end and Express and MongoDB REST API. Built solo in three days to see how much I could accomplish in a short amount of time.",
    caseStudy: {
      problem:
        "I came across a grocery shopping app concept on Behanced and wanted to see it live, not just admire the mockup. That set my challenge: faithfully translate a designer's static vision into a working product within a three-day timebox. I wanted real data, a real cart, and a real API. Could I do it?",
      approach:
        "I split the build into two services. The frontend is React with Redux Toolkit for cart and product state, styled with Tailwind CSS to match the Behance design closely. Behind it sits a REST API I built with Express, Node, and MongoDB, serving roughly ninety products across nine categories with full CRUD routes — fetch, search by name, create, update, and delete. Keeping the API separate meant the storefront consumed data the same way a production app would, rather than reading from a local fixture. Despite the timebox, the storefront shipped with the discipline of a larger project: TypeScript, Airbnb ESLint with jsx-a11y, Prettier, automated tests, and a CI workflow from the start.",
      result:
        "A working full-stack storefront, from designer mockup to functioning cart, in three days. It's also a useful time capsule: built in 2022, it shows my fundamentals before MDCT sharpened them. Today I'd extend TypeScript past the storefront and into the API, manage database credentials through environment variables instead of a config file passed around by hand, and introduce Playwright or Cypress for End-to-End testing.",
    },
    stack: [
      "React",
      "Redux Toolkit",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    links: {
      repo: "https://github.com/ntsummers1/Grocery-Shopping-React-App",
      api: "https://github.com/ntsummers1/Grocery-Shopping-Express-API",
    },
    featured: false,
  },
];
