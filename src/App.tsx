import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { Decor, PatrolBot, PlayRobot } from './Extras';
import { addMotion } from './motion';

function Gear({ className }: { className: string }) {
  return <svg className={`gear ${className}`} viewBox="0 0 100 100" aria-hidden="true"><path fillRule="evenodd" d="M90.0,50.0 L99.8,53.9 L98.6,61.7 L88.0,62.4 L84.6,70.0 L91.2,78.3 L86.3,84.4 L76.8,79.7 L70.0,84.6 L71.5,95.1 L64.2,97.9 L58.3,89.1 L50.0,90.0 L46.1,99.8 L38.3,98.6 L37.6,88.0 L30.0,84.6 L21.7,91.2 L15.6,86.3 L20.3,76.8 L15.4,70.0 L4.9,71.5 L2.1,64.2 L10.9,58.3 L10.0,50.0 L0.2,46.1 L1.4,38.3 L12.0,37.6 L15.4,30.0 L8.8,21.7 L13.7,15.6 L23.2,20.3 L30.0,15.4 L28.5,4.9 L35.8,2.1 L41.7,10.9 L50.0,10.0 L53.9,0.2 L61.7,1.4 L62.4,12.0 L70.0,15.4 L78.3,8.8 L84.4,13.7 L79.7,23.2 L84.6,30.0 L95.1,28.5 L97.9,35.8 L89.1,41.7Z M50 32a18 18 0 1 0 0.1 0Z"/></svg>;
}

function Ticker({ items, back }: { items: string[]; back?: boolean }) {
  const row = [...items, ...items];
  return <div className={back ? 'ticker back' : 'ticker'}>
    <ul>{[...row, ...row].map((t, i) => <li key={i} aria-hidden={i >= items.length}>{t}</li>)}</ul>
  </div>;
}

function About({ red, onSwap }: { red: boolean; onSwap: () => void }) {
  return <>
<div className="hero"><div className="wrap">
<div className="row"><div>
<h1 className="lines"><span>I build robots, </span><span>games and </span><span>software.</span></h1>
<p>Grade 11 at Oakridge Secondary School and captain of FRC Team 3739, Oakbotics.</p>
<div className="actions"><Link className="btn" to="/projects">See my projects</Link><Link className="btn alt" to="/robotics">My robotics story</Link></div>
</div><div className="photo"><Gear className="g1"/><Gear className="g2"/><img src="/Profile%20Pic.jpg" alt="Alhadi Ghenniwa"/></div></div>
<div className="bumper"><span className="big">3739</span><p>Team Captain, Oakbotics. FIRST Robotics Competition.</p><button className="swap" type="button" onClick={onSwap}>Switch to {red ? 'blue' : 'red'} alliance</button></div>
</div></div>
<section><div className="wrap two">
<div><h2>Hi, I'm Alhadi.</h2><p className="lead">My full name is Alhadi Hamada Ghenniwa. I'm a Grade 11 student with a passion for STEM, learning about new technologies and how to make them work.</p></div>
<div><p>I have a passion for computer science, software engineering, and robotics. From movies to competitions, there is always something new for me to discover in these fields.</p><br/>
<p>Programming is another form of art. An empty C# file is an open canvas where I can create a world full of innovation.</p><br/></div>
</div></section>
<section className="dark story"><div className="wrap">
<p className="say">I've been programming for about <em>ten years</em>, six of them in <em>Unity</em>. Our game Kitchen Queue finished in the <em>top 7%</em> for enjoyment at GMTK Game Jam 2026.</p>
</div>
<Ticker items={['C', 'C++', 'C#', 'Java', 'JavaScript', 'Python']} />
<Ticker items={['Go', 'HTML', 'CSS', 'React', 'Flask', 'Flutter', 'Unity']} back />
</section>
<section className="floor"><div className="wrap"><h2>Things I've made</h2><div className="three">
<Link className="box" to="/projects#kitchen-queue"><h3>Kitchen Queue</h3><p>A game jam entry where I handled all the software.</p></Link>
<Link className="box" to="/projects#clerkly"><h3>Clerkly</h3><p>A legal workflow prototype built in a six-hour hackathon.</p></Link>
<Link className="box" to="/projects#sonora"><h3>SONORA</h3><p>A desktop music production app I'm building in C++.</p></Link>
</div></div></section>
  </>;
}

function Projects() {
  return <div className="p-projects">
<div className="title"><Decor kind="code" /><div className="wrap"><h1>Projects</h1><p>What I made and where I contributed.</p></div></div>
<section><div className="wrap">
<article id="kitchen-queue" className="proj two"><div><h2>Kitchen Queue</h2><p>A team game built for GMTK Game Jam 2026.</p>
<ul className="pts"><li>Team of four; I implemented all the game functionality.</li><li>Placed in the top 7% for Enjoyment.</li></ul>
<ul className="chips"><li>Unity</li><li>Game development</li></ul><a className="btn" target="_blank" rel="noreferrer" href="https://fishy-101.itch.io/kitchen-queue">Play Kitchen Queue</a></div>
<div><img src="/Kitchen%20Queue%20photo.jpg" alt="Kitchen Queue gameplay"/></div></article>
<article id="clerkly" className="proj"><h2>Clerkly</h2><p className="lead">"Verified legal work. Not another meeting summary."</p>
<ul className="pts"><li>Built by a team of three in a six-hour CANTerminal Hackathon hosted by CANTutor AI.</li><li>I mainly did the backend: API, SQLite database logic, document generation and VoiceOS integration.</li><li>The demo covers time tracking, transcript-backed facts, document edits, approval invalidation and invoices.</li></ul>
<p>Hackathon prototype, not validated for real legal use.</p><ul className="chips"><li>Go</li><li>SQLite</li><li>React</li><li>VoiceOS</li></ul></article>
<article id="sonora" className="proj"><h2>SONORA</h2><p className="lead">A native C++ desktop DAW exploring an affordable music production workflow. In development.</p>
<ul className="pts"><li>Phase 1: audio device selection and setup, test tone playback, output monitoring and transport controls.</li><li>Creates, saves and reopens real project files.</li></ul>
<div className="stats"><div><b>98/98</b>automated tests passed at Phase 1</div><div><b>0</b>warnings in Phase 1 Debug and Release builds</div></div><ul className="chips"><li>C++</li><li>Native desktop</li><li>Audio</li></ul></article>
<article className="proj"><h2>Guitar Legend: The Final Tour</h2><p>Grade 11 Computer Science final project, built in C++ with raylib.</p></article>
</div></section>
  </div>;
}

function Robotics() {
  return <div className="p-robotics">
<div className="title"><Gear className="t1" /><Gear className="t2" /><Gear className="t3" /><div className="wrap"><h1>Rookie to captain</h1><p>Programming, strategy, business and outreach with FRC Team 3739, Oakbotics.</p></div></div>
<PlayRobot />
<section><div className="wrap two"><ol className="timeline">
<li><span className="tag">Grade 9</span><h3>Programming Rookie to Programming Lead</h3><p>Joined as a rookie, supported the software team during Worlds as Software Lead, and became Programming Lead.</p></li>
<li><span className="tag">Grade 10</span><h3>Programming Lead and Strategy Lead</h3><p>Balanced technical work with match strategy, team finances, sponsorship outreach and events.</p><ul className="chips"><li>Human Player</li><li>Business Rep</li><li>Outreach Rep</li><li>Finance Rep</li></ul></li>
<li><span className="tag">Grade 11</span><h3>Team Captain</h3><p>Leading programming and strategy while coordinating business and outreach.</p><ul className="chips"><li>Programming Lead</li><li>Strategy Lead</li><li>Business Lead</li><li>Outreach Rep</li></ul></li>
</ol><div className="shots"><img src="/Handshake.jpg" alt="Alhadi shaking hands at a robotics competition"/><img src="/Robot%20Photo.JPG" alt="The Oakbotics robot"/></div></div></section>
<section className="floor"><div className="wrap"><h2>What I do</h2><div className="three">
<div className="box"><h3>Programming</h3><p>Worked in Java and taught members basic object-oriented programming. Learned how robots run in autonomous mode and explored computer vision.</p></div>
<div className="box"><h3>Strategy</h3><p>Worked with teams around the province on alliance strategy, match preparation and match-day decisions.</p></div>
<div className="box"><h3>Business</h3><p>Managed team finances, collected sponsorships, coordinated outreach, and kept members on task with cold calls and emails.</p></div>
</div>
<div className="two photos"><img src="/Drive%20Team%20photo.jpg" alt="Oakbotics drive team at competition"/><img src="/Game%20Planning%20robotics.jpg" alt="Oakbotics team planning a match"/></div>
</div></section>
<section className="community"><div className="wrap"><h2>In the community</h2><div className="quad">
<div className="box"><h3>Oaktalk</h3><p>We partner with Oakridge clubs to invite guest speakers on current topics.</p></div>
<div className="box"><h3>School assemblies</h3><p>We show the robot while an emcee shares the season's accomplishments.</p></div>
<div className="box"><h3>Feeder school demos</h3><p>Subteams explain their work, and students see the robot and learn how to join.</p></div>
<div className="box"><h3>High School Here I Come</h3><p>Student reps introduce Oakbotics to incoming students.</p></div>
</div></div></section>
  </div>;
}

function Academics() {
  return <div className="p-academics">
<div className="title"><Decor kind="grades" /><div className="wrap"><h1>Academics</h1><p>Oakridge Secondary School, Grade 11.</p></div></div>
<section><div className="wrap stats grades"><div><b>99%</b>ICS4U computer science (in progress)</div><div><b>96%</b>ICS3U computer science</div><div><b>Grade 9</b>Honour Roll</div><div><b>Grade 10</b>Honour Roll</div></div></section>
<section className="floor"><div className="wrap two"><div><h2>Started with a game dev dream</h2><p>I've been programming for about ten years. It began with wanting to become a game developer, and grew through years of working with Unity and exploring technologies out of curiosity.</p></div>
<div><h3>Strongest languages</h3><p>C for systems and fundamentals, C++ for native projects, C# for Unity and more.</p><br/><h3>Also explored</h3><ul className="chips"><li>Java</li><li>JavaScript</li><li>HTML</li><li>CSS</li><li>Python</li><li>Go</li></ul><h3>Frameworks</h3><ul className="chips"><li>React</li><li>Flask</li><li>Flutter</li></ul></div></div></section>
  </div>;
}

function Music() {
  return <div className="p-music">
<div className="title"><Decor kind="notes" /><div className="wrap"><h1>Low brass</h1><p>Four years on tuba, three on trombone.</p></div></div>
<section><div className="wrap"><ol className="timeline">
<li><span className="tag">Grade 9</span><h3>Grade 9 Band, Junior Jazz, Choir</h3><p>Tuba in band (moved up to perform with Grade 10 Band), 3rd chair trombone in Junior Jazz, bass in choir.</p></li>
<li><span className="tag">Grade 10</span><h3>Senior Band soloist, 1st chair trombone</h3><p>Tuba in Junior Band and Senior Band (two-time soloist), 1st chair and soloist in Junior Jazz, baritone in choir, Music Council member.</p></li>
<li><span className="tag">Grade 11</span><h3>Senior Band and Senior Jazz</h3><p>Tuba in Senior Band, bass trombone in Senior Jazz, Music Council member.</p></li>
</ol><p className="lead">I've performed solo pieces at the London Kiwanis Music Festival.</p></div></section>
  </div>;
}

function Deca() {
  return <div className="p-deca">
<div className="title"><Decor kind="chart" /><div className="wrap"><h1>DECA</h1><p>Director of Sponsorships, Oakridge DECA.</p></div></div>
<section><div className="wrap">
<div className="role">
<div><h2>Funding the chapter</h2><p>I help collect sponsorships and funding and support the chapter's financial sustainability.</p></div>
<ol className="track"><li style={{ '--i': 0 } as React.CSSProperties}><span><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 40V10l16-5v35M24 18l16 5v17M4 40h40M13 16h6M13 24h6M13 32h6M30 29h4M30 35h4"/></svg></span>Sponsors</li><li style={{ '--i': 1 } as React.CSSProperties}><span><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6a18 18 0 1 0 0.1 0M30 17c-2-4-12-4-12 2s12 3 12 9-10 7-13 2M24 11v3M24 34v3"/></svg></span>Funding</li><li style={{ '--i': 2 } as React.CSSProperties}><span><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 9a6 6 0 1 0 0.1 0M10 18a4.5 4.5 0 1 0 0.1 0M38 18a4.5 4.5 0 1 0 0.1 0M13 41v-6c0-15 22-15 22 0v6M3 39v-4c0-7 5-9 10-8M45 39v-4c0-7-5-9-10-8"/></svg></span>Our chapter</li></ol>
</div>
</div></section>
<section className="floor"><div className="wrap"><h2>Competing</h2><div className="events">
<article className="event">
<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 8h36v24H6zM24 32v6M15 44l9-6 9 6M14 24l7-7 5 5 8-9"/></svg>
<h3>Invited for LDA</h3><p>Didn't qualify for Provincials, and was invited to LDA, a presentation event on leadership in DECA.</p></article>
<article className="event">
<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 44V5M12 8h26l-6 9 6 9H12"/></svg>
<h3>Chapter competitor</h3><p>Competed with the Oakridge chapter.</p></article>
</div></div></section>
  </div>;
}

function NotFound() {
  return <div className="title"><div className="wrap"><h1>Page not found</h1><p><Link to="/">Back to About</Link></p></div></div>;
}

const navigation = [['/', 'About'], ['/projects', 'Projects'], ['/robotics', 'Robotics'], ['/academics', 'Academics'], ['/music', 'Music'], ['/deca', 'DECA']];

export default function App() {
  const [red, setRed] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => { document.documentElement.dataset.alliance = red ? 'red' : 'blue'; }, [red]);
  useEffect(() => {
    const label = navigation.find(([path]) => path === pathname)?.[1];
    document.title = label && pathname !== '/' ? `${label} | Alhadi Ghenniwa` : 'Alhadi Ghenniwa';
    if (hash) {
      requestAnimationFrame(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } else window.scrollTo(0, 0);
    return addMotion();
  }, [pathname, hash]);

  return <>
    <header><div className="wrap">
      <Link className="name" to="/">Alhadi Ghenniwa</Link>
      <nav aria-label="Main">{navigation.map(([path, label]) => <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>)}</nav>
    </div></header>
    <main key={pathname}>
      <Routes>
        <Route path="/" element={<About red={red} onSwap={() => setRed(!red)} />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/robotics" element={<Robotics />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/music" element={<Music />} />
        <Route path="/deca" element={<Deca />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <div className="beam"><PatrolBot page={pathname} /></div>
    <footer><div className="wrap"><h2>Get in touch</h2><p>Based in London, Ontario.</p>
<a className="btn" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/alhadi-ghenniwa-940b81320">Message me on LinkedIn</a><a className="btn alt" target="_blank" rel="noreferrer" href="https://github.com/ThatLibyanGuy759">See my GitHub</a></div></footer>
  </>;
}
