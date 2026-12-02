import React, {useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
const projects = [
  {
    "name": "Outcome Based Education",
    "code": "OBE",
    "type": "Academic analytics",
    "desc": "Independently developed database functionality for outcome-based education workflows and academic reporting.",
    "details": {
      "overview": "Academic assessment module that connects student performance with defined learning outcomes and supports institutional reporting.",
      "objective": "Support consistent outcome calculations and reduce manual reporting work.",
      "responsibilities": [
        "Independently developed database functionality for the OBE module.",
        "Designed SQL logic for academic outcome calculations.",
        "Developed queries and stored procedures supporting academic reports."
      ],
      "implementation": [
        "Process academic records using SQL Server.",
        "Apply outcome calculation rules and aggregate results for reporting.",
        "Validate calculation inputs and outputs."
      ],
      "challenges": "Academic calculations need consistent rules across reports; database-level calculation logic provides a common processing layer.",
      "impact": "Supports repeatable academic assessment and reporting."
    },
    "tags": [
      "T-SQL",
      "Reporting",
      "Stored procedures"
    ]
  },
  {
    "name": "Digital Valuation System",
    "code": "DVS",
    "type": "Examination systems",
    "desc": "Contributed to digital evaluation and marks processing workflows used by 50+ colleges.",
    "details": {
      "overview": "Digital examination evaluation platform supporting answer-script evaluation and marks processing.",
      "objective": "Maintain reliable marks processing and validation during digital evaluation.",
      "responsibilities": [
        "Supported database processing for valuation workflows.",
        "Worked on marks validation and stored procedure maintenance.",
        "Investigated production issues affecting examination processing."
      ],
      "implementation": [
        "Process valuation and marks records through SQL Server stored procedures.",
        "Apply validation rules before saving examination data.",
        "Investigate database errors and data inconsistencies."
      ],
      "challenges": "Marks-saving failures and inconsistent records require careful investigation of database logic and validation conditions.",
      "impact": "Contributed to a platform used by 50+ colleges."
    },
    "tags": [
      "SQL Server",
      "Validation",
      "Production support"
    ]
  },
  {
    "name": "Question Paper Generation",
    "code": "QPG",
    "type": "Exam automation",
    "desc": "Implemented database logic supporting examination patterns and question paper generation.",
    "details": {
      "overview": "Examination automation module supporting paper patterns and academic configuration.",
      "objective": "Support consistent question paper preparation according to examination requirements.",
      "responsibilities": [
        "Developed database logic for examination patterns.",
        "Worked on course, branch, semester and regulation configurations.",
        "Investigated duplicate pattern-saving behavior."
      ],
      "implementation": [
        "Process examination configuration through stored procedures.",
        "Apply academic configuration and pattern rules.",
        "Support regular and supplementary examination configurations."
      ],
      "challenges": "Multiple branch and course configurations can create duplicate records; investigating insertion logic helps identify the cause.",
      "impact": "Supports structured question paper configuration and generation."
    },
    "tags": [
      "T-SQL",
      "Database logic",
      "Stored procedures"
    ]
  },
  {
    "name": "Examination Workflows",
    "code": "EXM",
    "type": "Academic ERP",
    "desc": "Developed and maintained stored procedures for academic examination processing.",
    "details": {
      "overview": "Academic ERP database functionality supporting examination records and operational workflows.",
      "objective": "Maintain reliable examination data processing and validation.",
      "responsibilities": [
        "Developed and maintained examination stored procedures.",
        "Supported data validation and production troubleshooting.",
        "Worked on stored procedure security improvements."
      ],
      "implementation": [
        "Apply examination business rules using T-SQL.",
        "Process relational examination records and validate inputs.",
        "Review dynamic SQL for injection risks while preserving business logic."
      ],
      "challenges": "Existing examination workflows require changes that preserve business logic while addressing validation and security concerns.",
      "impact": "Supports consistent examination processing and maintainable database functionality."
    },
    "tags": [
      "SQL Server",
      "Stored procedures",
      "Data validation"
    ]
  }
];
const sections=['About','Experience','Projects','Skills','Education','Contact'];
const email='saiakashchikklea@gmail.com';
function App(){const [menu,setMenu]=useState(false),[typed,setTyped]=useState(''),[active,setActive]=useState(null),[filter,setFilter]=useState('All');const dialog=useRef(null);
useEffect(()=>{const words=['SQL Developer','Database Developer','Aspiring Data Engineer'];let w=0,i=0,back=false;const timer=setInterval(()=>{const word=words[w];i+=back?-1:1;setTyped(word.slice(0,i));if(i===word.length)back=true;if(i===0){back=false;w=(w+1)%words.length;}},110);return()=>clearInterval(timer)},[]);
useEffect(()=>{const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));return()=>obs.disconnect()},[]);
useEffect(()=>{if(active&&dialog.current&&!dialog.current.open){dialog.current.showModal();dialog.current.scrollTop=0;}},[active]);
return <><header><nav><a className="brand" href="#home">SA<span> / SQL</span></a><button className="menu" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>☰</button><div className={'links '+(menu?'open':'')}>{sections.map(s=><a key={s} href={'#'+s.toLowerCase()} onClick={()=>setMenu(false)}>{s}</a>)}</div></nav></header><main id="home"><section className="hero"><div><div className="eyebrow"><i/> OPEN TO OPPORTUNITIES</div><h1>Sai Aakash<br/><span>Chikkela.</span></h1><div className="typing" aria-hidden="true">{typed}<b>▍</b></div><p>Building reliable database solutions for real-world academic and examination systems. Growing into modern data engineering with Azure Databricks.</p><div className="actions"><a className="button primary" href="#projects">Explore my work ↗</a><a className="button" href="#contact">Get in touch</a></div></div><div className="terminal"><div className="terminalbar"><i/><i/><i/><span>developer.sql</span></div><pre><em>-- Developer profile</em>{'\n'}<strong>SELECT</strong> expertise, experience{'\n'}<strong>FROM</strong> developer_profile{'\n'}<strong>WHERE</strong> name = <mark>'Sai Aakash'</mark>;{'\n\n'}<em>-- SQL Server • T-SQL • Databricks</em>{'\n'}<span className="cursor">▍</span></pre></div></section><div className="stats"><div><strong>~2 yrs</strong>Professional experience</div><div><strong>50+</strong>Colleges using DVS</div><div><strong>SQL</strong>Core specialization</div></div><section id="about" className="reveal"><small>01 / PROFILE</small><h2>About me</h2><p className="lead">Software developer focused on SQL Server, complex queries, stored procedures, database design, query optimization and production support. I am expanding my skills into cloud data engineering.</p></section><section id="experience" className="reveal"><small>02 / CAREER</small><h2>Professional experience</h2><article className="panel timeline"><span className="eyebrow">DEC 2024 — PRESENT</span><h3>Software Developer</h3><p className="accent">Bees Software Solutions</p><p>Develop and support database logic for academic ERP and examination workflows, troubleshoot production issues and implement reliable data processing.</p></article></section><section id="projects" className="reveal"><small>03 / SELECTED WORK</small><h2>Projects that make an impact</h2><div className="filters">{['All','Academic analytics','Examination systems','Exam automation','Academic ERP'].map(f=><button key={f} className={filter===f?'selected':''} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="grid">{projects.filter(p=>filter==='All'||p.type===filter).map(p=><article className="panel project" key={p.code}><div className="projectcode">{p.code}</div><small>{p.type}</small><h3>{p.name}</h3><p>{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><button className="detail" onClick={()=>setActive(p)}>View project details ↗</button></article>)}</div></section><section id="skills" className="reveal"><small>04 / TOOLKIT</small><h2>Technical skills</h2><div className="grid">{[
  [
    "Professional expertise",
    [
      "SQL Server",
      "T-SQL",
      "Stored Procedures",
      "Complex Queries",
      "Query Optimization",
      "Database Design",
      "Views",
      "Functions",
      "Triggers",
      "Production Support"
    ]
  ],
  [
    "Programming languages",
    [
      "Python (Basic)",
      "Java (Basic)",
      "JavaScript (Basic)"
    ]
  ],
  [
    "Web development",
    [
      "React.js (Basic)",
      "HTML",
      "CSS",
      "Vite"
    ]
  ],
  [
    "Cloud & Data Engineering (Learning)",
    [
      "Microsoft Azure",
      "Azure Databricks",
      "Apache Spark",
      "PySpark",
      "Delta Lake",
      "ETL Concepts"
    ]
  ],
  [
    "Development tools",
    [
      "SQL Server Management Studio (SSMS)",
      "Visual Studio Code"
    ]
  ]
].map(([title,tags])=><article className="panel" key={title}><h3>{title}</h3><div className="tags">{tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div></section><section id="education" className="reveal"><small>05 / EDUCATION</small><h2>Academic background</h2><div className="grid"><article className="panel"><h3>Master of Computer Applications</h3><p>Omega PG College · 2022–2024</p></article><article className="panel"><h3>Bachelor of Science</h3><p>Nishitha Commerce & Science College · 2019–2022</p></article></div></section><section id="contact" className="reveal contact"><small>06 / CONTACT</small><h2>Let's build something together.</h2><p>Open to SQL development and junior data engineering opportunities.</p><div className="actions"><a className="button primary" href={'mailto:'+email}>Email me ↗</a><a className="button" href="https://www.linkedin.com/in/saiaakashchikkela/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a className="button" href={'mailto:'+email+'?subject=Resume%20request'}>Request résumé</a></div></section></main><footer>© 2026 Sai Aakash Chikkela <a href="#home">Back to top ↑</a></footer><dialog className="case-study" ref={dialog} aria-labelledby="case-title" onClose={()=>setActive(null)} onClick={e=>{if(e.target===dialog.current){const r=dialog.current.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.current.close();}}}>
{active&&<>
  <div className="case-header"><small>{active.code} / {active.type}</small><button className="close" aria-label="Close project" onClick={()=>dialog.current.close()}>×</button><h2 id="case-title">{active.name}</h2><p>{active.desc}</p></div>
  {[["Project overview",active.details.overview],["Project objective",active.details.objective],["My responsibilities",active.details.responsibilities],["Technical implementation",active.details.implementation],["Technical challenges",active.details.challenges],["Business impact",active.details.impact]].map(([heading,body],index)=><div className="case-section" key={heading}><h3><span>{String(index+1).padStart(2,'0')} / </span>{heading}</h3>{Array.isArray(body)?<ul>{body.map(item=><li key={item}>{item}</li>)}</ul>:<p>{body}</p>}</div>)}
  <div className="case-section"><h3>07 / Technologies used</h3><div className="tags">{active.tags.map(t=><span key={t}>{t}</span>)}</div></div>
  <button className="button primary" onClick={()=>dialog.current.close()}>← Back to projects</button>
</>}
</dialog></>}
createRoot(document.getElementById('root')).render(<App/>);
