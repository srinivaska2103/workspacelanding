'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity, ArrowRight, ArrowUpRight, Bell, CalendarDays, ChartNoAxesCombined,
  ChevronDown, CircleCheck, ClipboardList, Clock3, FolderKanban, LayoutDashboard,
  Layers3, MessageCircle, Search, Settings, UsersRound,
} from 'lucide-react';
import { Reveal } from './Motion';

const views = [
  { label: 'CEO Executive', title: 'Business overview', subtitle: 'Here’s what’s happening across your workspace today.', icon: ChartNoAxesCombined, kind: 'executive' },
  { label: 'HR Management', title: 'HR management', subtitle: 'Manage employee records, onboarding and leave requests.', icon: UsersRound, kind: 'hr',
    stats: [['Employees', '24', '+2 this month'], ['Open leave requests', '3', 'Awaiting review'], ['New starters', '2', 'This month']],
    rows: [['Anya Sharma', 'Product Design', 'Active'], ['Dev Mehta', 'Engineering', 'Active'], ['Sam Chen', 'Operations', 'Onboarding'], ['Maya Rao', 'People Ops', 'On leave']],
    columns: ['Employee', 'Department', 'Status'], panel: 'Employee directory' },
  { label: 'Project Management', title: 'Projects', subtitle: 'Follow active work, deadlines and project ownership.', icon: FolderKanban, kind: 'projects',
    stats: [['Active projects', '12', '+3 this month'], ['Due this week', '4', 'Across 3 teams'], ['Tasks complete', '95%', 'This month']],
    rows: [['Website Redesign', 'Product Design', 'In progress'], ['Client Portal', 'Engineering', 'In review'], ['Brand Guidelines', 'Marketing', 'Complete'], ['Onboarding Flow', 'Operations', 'In progress']],
    columns: ['Project', 'Team', 'Status'], panel: 'Active projects' },
  { label: 'Employee', title: 'My workspace', subtitle: 'See your assigned tasks and your schedule at a glance.', icon: ClipboardList, kind: 'employee',
    stats: [['My tasks', '8', '4 due this week'], ['Hours logged', '32h', 'This week'], ['Tasks complete', '12', 'This month']],
    rows: [['Review homepage', 'Website Redesign', 'Today'], ['Update wireframes', 'Client Portal', 'Tomorrow'], ['Share design notes', 'Brand Guidelines', 'Complete'], ['Team sync', 'Operations', 'Friday']],
    columns: ['Task', 'Project', 'Due'], panel: 'My tasks' },
  { label: 'Team Chat', title: 'Team chat', subtitle: 'Keep conversations organized by team and project.', icon: MessageCircle, kind: 'chat' },
  { label: 'Attendance', title: 'Attendance', subtitle: 'Track check-ins, working hours and attendance status.', icon: Clock3, kind: 'attendance',
    stats: [['Present today', '22', 'Of 24 employees'], ['Late check-ins', '1', 'Today'], ['Average hours', '7.8h', 'This week']],
    rows: [['Anya Sharma', '09:00 AM', 'Present'], ['Dev Mehta', '08:54 AM', 'Present'], ['Sam Chen', '09:21 AM', 'Late'], ['Maya Rao', '—', 'On leave']],
    columns: ['Employee', 'Check-in', 'Status'], panel: 'Today’s attendance' },
];

const sidebar = [
  [LayoutDashboard, 'Overview', 'executive'], [UsersRound, 'Employees', 'hr'], [FolderKanban, 'Projects', 'projects'],
  [Clock3, 'Attendance', 'attendance'], [MessageCircle, 'Team chat', 'chat'], [ClipboardList, 'My workspace', 'employee'],
];
const metrics = [
  [FolderKanban, 'Active projects', '12', '+3 this month', 'purple'],
  [UsersRound, 'Total employees', '24', '+2 this month', 'blue'],
  [CircleCheck, 'Task completion', '95%', '+8% this month', 'green'],
  [Clock3, 'Attendance today', '92%', '22 of 24 present', 'orange'],
];

function Metric({ icon: Icon, label, value, note, color }) {
  return (
    <div className="dash-stat">
      <div className={`dash-icon tone-${color}`}><Icon aria-hidden="true" /></div>
      <div className="dash-stat-label">{label}</div>
      <div className="dash-stat-value">{value}</div>
      <span className="dash-stat-note">{note.startsWith('+') && <ArrowUpRight aria-hidden="true" />}{note}</span>
    </div>
  );
}

function ProjectChart() {
  const bars = [[41, 28], [58, 40], [45, 33], [70, 54], [62, 48], [84, 59], [74, 61]];
  return (
    <div className="dash-panel">
      <div className="dash-panel-header"><div><strong>Project activity</strong><span>Tasks completed this week</span></div><span className="dash-select">This week <ChevronDown /></span></div>
      <div className="chart" role="img" aria-label="Sample project activity. Tasks completed peak on Saturday.">
        <div className="chart-scale" aria-hidden="true"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div>
        <div className="chart-area" aria-hidden="true">
          <div className="chart-lines"><i /><i /><i /><i /><i /></div>
          <div className="chart-bars">
            {bars.map(([primary, secondary], i) => (
              <div className="bar-group" key={i}><div className="bars"><i style={{ height: `${primary}%` }} /><i style={{ height: `${secondary}%` }} /></div><span>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</span></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const activity = [
  ['AS', 'Anya Sharma', 'completed a design task', '2m ago', 'purple'],
  ['DM', 'Dev Mehta', 'checked in', '18m ago', 'blue'],
  ['SC', 'Sam Chen', 'updated Client Portal', '32m ago', 'green'],
  ['MR', 'Maya Rao', 'posted in Team Chat', '1h ago', 'orange'],
];

function ExecutiveView() {
  return (
    <>
      <div className="dash-stats">{metrics.map(([icon, label, value, note, color]) => <Metric key={label} {...{ icon, label, value, note, color }} />)}</div>
      <div className="dash-analytics">
        <ProjectChart />
        <div className="dash-panel dash-activity">
          <div className="dash-panel-header"><div><strong>Team activity</strong><span>Recent notifications</span></div><Bell aria-hidden="true" /></div>
          {activity.map(([initials, name, action, time, color]) => (
            <div className="activity-row" key={name}>
              <span className={`avatar tone-${color}`}>{initials}</span>
              <div><strong>{name}</strong><span>{action}</span></div>
              <time>{time}</time>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function ChatView() {
  return (
    <div className="dash-panel chat-panel">
      <div className="chat-list"><strong>Channels</strong><span className="chat-active"># project-design</span><span># general</span><span># operations</span><strong>Direct messages</strong><span>Anya Sharma</span><span>Dev Mehta</span></div>
      <div className="chat-content">
        <div className="dash-panel-header"><div><strong># project-design</strong><span>Website Redesign</span></div></div>
        {[
          ['AS', 'Anya Sharma', 'I added the homepage drafts to the project for review.', 'purple', '10:24 AM'],
          ['DM', 'Dev Mehta', 'Thanks! I’ll review them before our afternoon sync.', 'blue', '10:26 AM'],
          ['SC', 'Sam Chen', '@Anya The updated project deadline is in the calendar.', 'green', '10:33 AM'],
        ].map(([initials, name, message, color, time]) => (
          <div className="activity-row" key={name}><span className={`avatar tone-${color}`}>{initials}</span><div><strong>{name}</strong><span>{message}</span></div><time>{time}</time></div>
        ))}
        <div className="chat-composer">Message #project-design <ArrowRight /></div>
      </div>
    </div>
  );
}

function TableView({ view }) {
  return (
    <>
      <div className="dash-stats three">{view.stats.map(([label, value, note], index) => <Metric key={label} icon={[view.icon, ClipboardList, Activity][index]} color={['purple', 'blue', 'green'][index]} {...{ label, value, note }} />)}</div>
      <div className="dash-panel dash-table">
        <div className="dash-panel-header"><div><strong>{view.panel}</strong><span>Workspace sample data</span></div></div>
        <table><thead><tr>{view.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
          <tbody>{view.rows.map(([name, detail, status]) => (
            <tr key={name}><th scope="row">{name}</th><td>{detail}</td><td><span className="status-chip">{status}</span></td></tr>
          ))}</tbody>
        </table>
      </div>
    </>
  );
}

function BrowserFrame({ view }) {
  return (
    <div className="browser-frame" aria-label={`${view.title} product preview with sample data`}>
      <div className="browser-toolbar">
        <div className="traffic-lights" aria-hidden="true"><i /><i /><i /></div>
        <span className="browser-address"><Layers3 aria-hidden="true" /> Freelance Workspace <span>/</span> {view.label}</span>
        <span className="preview-label">Product preview</span>
      </div>
      <div className="dash-layout">
        <aside className="dash-sidebar" aria-hidden="true">
          <div className="dash-brand"><span><Layers3 /></span> Workspace</div>
          <div className="sidebar-label">WORKSPACE</div>
          {sidebar.map(([Icon, label, id]) => <div className={`dash-nav ${view.kind === id ? 'dash-nav-active' : ''}`} key={id}><Icon /> {label}</div>)}
          <div className="dash-settings"><div className="dash-nav"><Settings /> Settings</div><div className="dash-user"><span className="avatar tone-purple">FT</span><div><strong>Freelance Tech</strong><span>My workspace</span></div></div></div>
        </aside>
        <div className="dash-main">
          <div className="dash-topbar" aria-hidden="true"><span>Workspace <b>/</b> {view.label}</span><div><Search /><Bell /><span className="avatar tone-purple">FT</span></div></div>
          <div className="dash-body">
            <div className="dash-heading"><div><p className="dash-title">{view.title}</p><p>{view.subtitle}</p></div><span className="dash-date"><CalendarDays /> This week</span></div>
            {view.kind === 'executive' ? <ExecutiveView /> : view.kind === 'chat' ? <ChatView /> : <TableView view={view} />}
          </div>
        </div>
      </div>
    </div>
  );
}

const floatCards = [
  [FolderKanban, '12 Active Projects', 'Work in progress', 'purple'],
  [UsersRound, '24 Employees', 'Across your teams', 'blue'],
  [CircleCheck, '95% Task Completion', 'This month', 'green'],
  [Activity, 'Team Online', 'Available now', 'pink'],
];

export function HeroDashboard() {
  const reduce = useReducedMotion();
  return (
    <div className="hero-dashboard">
      <BrowserFrame view={views[0]} />
      {floatCards.map(([Icon, title, detail, color], index) => (
        <motion.div key={title} className={`float-card float-${index + 1}`} aria-hidden="true"
          initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.33 + index * 0.09 }}>
          <span className={`float-icon tone-${color}`}><Icon size={17} /></span>
          <span><strong>{title}</strong><small>{detail}</small></span>
        </motion.div>
      ))}
    </div>
  );
}

export function ProductShowcase() {
  const [selected, setSelected] = useState(0);
  return (
    <section className="section showcase" id="showcase">
      <div className="container">
        <Reveal className="section-heading centered">
          <span className="eyebrow">Product tour</span>
          <h2 id="showcase-title">Designed to Make Work Simple.</h2>
          <p>Explore the workspace from six different roles and workflows.</p>
        </Reveal>
        <div className="showcase-tabs" role="tablist" aria-labelledby="showcase-title" onKeyDown={(event) => {
          const keys = { ArrowRight: (selected + 1) % views.length, ArrowLeft: (selected + views.length - 1) % views.length, Home: 0, End: views.length - 1 };
          if (!Object.hasOwn(keys, event.key)) return;
          event.preventDefault();
          const index = keys[event.key];
          setSelected(index);
          event.currentTarget.querySelectorAll('[role="tab"]')[index].focus();
        }}>
          {views.map(({ icon: Icon, label, kind }, index) => (
            <button type="button" key={kind} id={`view-${kind}`} role="tab" aria-selected={selected === index} aria-controls="product-preview" tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)}><Icon size={16} />{label}</button>
          ))}
        </div>
        <div className="showcase-preview" id="product-preview" role="tabpanel" aria-labelledby={`view-${views[selected].kind}`} tabIndex={0}>
          <motion.div key={selected} initial={{ opacity: 0.55 }} animate={{ opacity: 1 }} transition={{ duration: 0.22 }}>
            <BrowserFrame view={views[selected]} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
