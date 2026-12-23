export type NavItem = { path: string; label: string; icon: string };
export type Milestone = { year: string; title: string; detail: string };
export type Project = { name: string; eyebrow: string; summary: string; details: string[]; tags: string[]; href?: string; accent: string };

export const navigation: NavItem[] = [
  { path: '/', label: 'About', icon: '◌' }, { path: '/academics', label: 'Academics', icon: '⌂' },
  { path: '/robotics', label: 'Robotics', icon: '⌘' }, { path: '/deca', label: 'DECA', icon: '↗' },
  { path: '/music', label: 'Music', icon: '♫' }, { path: '/projects', label: 'Projects', icon: '▧' },
];
export const academicMilestones: Milestone[] = [
  { year: 'Grade 9', title: 'Honor Roll', detail: 'Oakridge Secondary School' },
  { year: 'Grade 10', title: 'Honor Roll', detail: 'Oakridge Secondary School' },
  { year: 'ICS3U', title: '96%', detail: 'Ontario computer science' },
  { year: 'ICS4U', title: '99% · in progress', detail: 'Current course; not yet completed' },
];
export const roboticsYears = [
  { year: 'Grade 9', role: 'Programming Rookie → Programming Lead', tags: ['Software Lead during Worlds'], detail: 'Joined the programming group as a rookie, supported the software team during Worlds, and transitioned into the Programming Lead role.' },
  { year: 'Grade 10', role: 'Programming Lead · Strategy Lead', tags: ['Human Player', 'Business Representative', 'Outreach Representative', 'Finance Representative'], detail: 'Balanced technical work with match strategy, team finances, sponsorship outreach, and event representation.' },
  { year: 'Grade 11', role: 'Team Captain', tags: ['Programming Lead', 'Strategy Lead', 'Business Lead', 'Outreach Representative'], detail: 'Continued leading programming and strategy while coordinating business and outreach responsibilities as captain.' },
];
export const projects: Project[] = [
  { name: 'Kitchen Queue', eyebrow: 'GAME JAM · 2026', summary: 'A team game built for GMTK Game Jam 2026, where I handled all software development.', details: ['Created by a team of four; I was responsible for implementing the game functionality.', 'Placed in the top 7% for Enjoyment in GMTK Game Jam 2026.', 'See the project page for gameplay and details.'], tags: ['Unity', 'Game development', 'Team of 4'], href: 'https://fishy-101.itch.io/kitchen-queue', accent: 'peach' },
  { name: 'Clerkly', eyebrow: 'HACKATHON · CANTERMINAL', summary: '“Verified legal work. Not another meeting summary.” A VoiceOS integrated legal workflow prototype.', details: ['Built by a team of three during a six-hour CANTerminal Hackathon hosted by CANTutor AI.', 'My primary contribution was backend development: API, SQLite database logic, document generation, and VoiceOS integration.', 'The demonstration covers time tracking, transcript-backed facts, document edits, approval invalidation, and invoices. Hackathon prototype; not validated for real legal use.'], tags: ['Go', 'SQLite', 'React', 'VoiceOS'], accent: 'blue' },
  { name: 'SONORA', eyebrow: 'INDEPENDENT · IN DEVELOPMENT', summary: 'A native C++ desktop DAW project exploring an affordable music production workflow.', details: ['Phase 1 established audio device selection and configuration, diagnostic tone playback, output monitoring, and transport controls.', 'Creates, saves, and reopens actual project files.', 'Historical Phase 1 results: Debug and Release builds completed with zero warnings; 98/98 automated tests passed. These results describe that milestone, not every future build.'], tags: ['C++', 'Native desktop', 'Audio'], accent: 'violet' },
];
export const outreach = [
  ['Oaktalk', 'Oakbotics partners with Oakridge clubs to invite guest speakers discussing relevant or current topics.'],
  ['School Assemblies', 'The team showcases the robot while an emcee shares the season’s accomplishments.'],
  ['Feeder School Demonstrations', 'Subteams explain their work, and students can see the robot and learn how to get involved.'],
  ['High School Here I Come', 'Student representatives introduce Oakbotics and explain opportunities to incoming students.'],
];
