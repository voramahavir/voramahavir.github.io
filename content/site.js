// Page text that reads the same in every theme. A theme's page marks where each piece goes with data-fill="<key>",
// and core/page.js puts it there. Headlines, section labels and anything worded for the theme stay in the theme's page.
// Paths are from the site root; the core resolves them, so pages in subfolders work too.
const SITE={
 about:[
  "I'm a Solutions Architect at Coforge (formerly Encora), where I own frontend architecture and engineering standards for a high-traffic consumer booking platform built on Next.js and Azure.",
  "I introduced my team's AI-assisted development guidelines, and I push hard on accessibility, security and resilience. I started here as a Software Engineer and grew into the architect role. I wrote feature code hands-on up to my last project. Today I mentor engineers and write the code behind our standards, such as the markdown instruction files that guide AI code generation.",
  "Outside the editor I write technical articles and play competitive chess."],
 motto:'Empower teams. Enforce quality. Ship with confidence.',
 photo:{src:'photos/mahavirvora.webp',alt:'Mahavir Vora'},
 facts:[['Based in','Ahmedabad, India · open to remote work'],['Education','B.E. Computer Science & Engineering, Gujarat, 2015']],
 a11y:['Accessibility leadership',"Owner of the team's accessibility standard on a high-traffic booking platform."],
 chess:['Back-to-back chess champion','Winner of the Encora internal chess tournament in 2025 and 2026.'],
 chessPhotos:[
  ['photos/chess1.webp','Mahavir Vora playing chess at Encora Tournament 2025','Deep in concentration during the tournament'],
  ['photos/chess2.webp','Mahavir Vora receiving chess trophy at Encora','Back-to-back champion · Encora, Ahmedabad']],
 // [kicker, title, meta, link]; links that start with http open on another site and get ↗
 posts:[
  ['AI-first engineering case study','How I made AI coding agents follow our frontend standards','Dec 2026 · 7 min read','blog/ai-coding-agents-frontend-standards.html'],
  ["Encora Insights","A developer's guide to package.json",'On encora.com','https://www.encora.com/insights/a-developers-guide-to-package.json-best-practices-from-basics-to-mastery']],
 contactIntro:'Open to conversations about frontend architecture, accessibility and AI-assisted engineering.',
 email:'voramahavir@gmail.com',
 linkedin:'https://www.linkedin.com/in/mahavir-vora',
 location:'Ahmedabad, India',
 cv:'docs/Mahavir_Vora_CV.pdf',
 copyright:'© 2026 Mahavir Vora · Last updated Dec 2026'
};
