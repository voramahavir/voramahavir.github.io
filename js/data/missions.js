// The fifteen client projects and the four career stages.
// Projects: [name, start, end ('' = present), stage 0-3]. Dates are YYYY-MM or YYYY.
const MS=[["AwesomeFab","2015-09","2015-10",0],["SayDilSe","2015-10","2017-02",0],["Mind Your Account","2017-02","2018-02",0],
 ["Saveday","2017-07","2020-05",1],["RiskPro","2018-01","2018-03",1],["Unify","2018-01","2018-03",1],["Scholamatch","2018-03","2018-05",1],["AssetMark","2018-04","2018-06",1],["Arrowsight","2018-06","2018-08",1],["Sooryen website","2018-07","2018-08",1],["Quantamize","2018-08","2019-05",1],
 ["NFM Sales","2019-05","2026-11",2],["Nectar","2022","2023",2],["Veracross","2023","2024",2],["KOA","2026-11","",3]];

// Project briefs, keyed by project name. Any field can be left out. Example:
//   "KOA": {challenge:"…", role:"…", team:"…", approach:"…", outcome:"…", stack:"Angular, .NET 8"},
// The five below are from the project write-ups on the LinkedIn profile.
const BRIEF={
 "NFM Sales":{challenge:"NFM's sales associates use several large Angular apps on Microsoft Surface tablets for product selection, order management, customer engagement and checkout. The apps needed modernizing for performance, stability and maintainability.",
  role:"Led the modernization and ongoing development, with technical leadership and mentoring through code reviews, architecture guidance and knowledge-sharing sessions.",
  approach:"Scalable frontend architecture in Angular and RxJS for complex business workflows; modular code, unit testing and CI/CD as team practice; continuous Angular upgrades; requirements and priorities set with stakeholders.",
  outcome:"Better performance, stability and maintainability across the apps, more reliable deployments, and less technical debt from staying on current Angular versions.",
  stack:"Angular, RxJS, TypeScript, unit testing, CI/CD"},
 "AssetMark":{challenge:"AssetMark, a wealth management platform for financial advisors, needed its advisor and client onboarding workflows built and maintained in the Advisor Portal.",
  role:"Developer on the Advisor Portal's onboarding modules.",
  approach:"Modular React components for each onboarding flow, Redux for complex forms and asynchronous data, unit tests and code reviews, working closely with backend developers and UX designers.",
  outcome:"Accessible, responsive onboarding flows, carried through ongoing enhancements and maintenance.",
  stack:"React, Redux"},
 "Quantamize":{challenge:"Quantmize gives investors AI-powered ETF and stock recommendations, and its web experience runs on DotNetNuke, a .NET-based CMS.",
  role:"Software developer building and customizing the platform's web experience.",
  approach:"Custom DotNetNuke modules for interactive dashboards and content management, financial data services and dynamic feeds wired into the CMS, and custom skins and templates.",
  outcome:"Up-to-date investment insights in a modern UI, tuned for performance across browsers and devices, with deployment and production support.",
  stack:"DotNetNuke (DNN), .NET, SQL"},
 "Saveday":{challenge:"Save Day is a 401(k) platform that streamlines retirement planning and investment management for employees and employers.",
  role:"Developer on core modules of the AngularJS web app.",
  approach:"AngularJS components for onboarding, contribution management and investment selection; custom directives and two-way binding for complex forms and validation; secure REST APIs for account data and transactions.",
  outcome:"Features delivered on schedule through code reviews, unit testing and Agile sprints, with performance tuned across browsers.",
  stack:"AngularJS, Node.js, REST APIs"},
 "SayDilSe":{challenge:"Say Dil Se lets people share thoughts and stories anonymously, and needed its whole server side built from scratch.",
  role:"Sole backend developer.",
  approach:"A MySQL schema with stored procedures for content and analytics, REST APIs for the web app and admin panel, and a CodeIgniter 2 admin dashboard for moderation, approvals and configuration.",
  outcome:"A production backend with authentication, role-based access and activity logging, built for security, performance and scale.",
  stack:"PHP, CodeIgniter 2, MySQL, REST APIs"}
};

const PH=[["Stage 1","Early career","Sep 2015 to 2017","Where it started: web apps built end to end at BrillBrains, from CodeIgniter and PHP backends to the first Angular screens.",[6]],
 ["Stage 2","Growth","2017 to 2019","Eight client projects in two years, many of them in parallel, and the move to Encora in 2018.",[5]],
 ["Stage 3","Leadership","2019 to Nov 2026","NFM Sales ran for seven and a half years, while the role grew from Senior Software Engineer to Engineering Manager and Solutions Architect.",[4,3,2,1]],
 ["Stage 4","Architecture","Nov 2026 to present","The current chapter: one platform, one team, and the standards everyone builds on.",[0]]];
