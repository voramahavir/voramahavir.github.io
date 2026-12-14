// The fifteen client projects and the four career stages.
// Projects: [name, start, end ('' = present), stage 0-3]. Dates are YYYY-MM or YYYY.
const MS=[["AwesomeFab","2015-08","2015-10",0],["SayDilSe","2015-10","2017-02",0],["Mind Your Account","2017-02","2018-02",0],
 ["Saveday","2017-07","2020-05",1],["RiskPro","2018-01","2018-03",1],["Unify","2018-01","2018-03",1],["Scholamatch","2018-03","2018-05",1],["AssetMark","2018-04","2018-06",1],["Arrowsight","2018-06","2018-08",1],["Sooryen website","2018-07","2018-08",1],["Quantamize","2018-08","2019-05",1],
 ["NFM Sales","2019-05","2026-11",2],["Nectar","2022","2023",2],["Veracross","2023","2024",2],["KOA","2026-11","",3]];

// Project briefs, keyed by project name. Any field can be left out. Example:
//   "KOA": {challenge:"…", team:"…", approach:"…", outcome:"…", stack:"Angular, .NET 8"},
const BRIEF={
};

const PH=[["Stage 1","Early career","Aug 2015 to 2017","Where it started: web apps built end to end at BrillBrains, from CodeIgniter and PHP backends to the first Angular screens.",[6]],
 ["Stage 2","Growth","2017 to 2019","Eight client projects in two years, many of them in parallel, and the move to Encora in 2018.",[5]],
 ["Stage 3","Leadership","2019 to Nov 2026","NFM Sales ran for seven and a half years, while the role grew from Senior Software Engineer to Engineering Manager and Solutions Architect.",[4,3,2,1]],
 ["Stage 4","Architecture","Nov 2026 to present","Leading frontend architecture and engineering standards on KOA since November 2026.",[0]]];
