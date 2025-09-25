import './App.css';
import profileImg from '/images/profile.jpg';

function App() {
  return (
    <div className="AppLayout">
      <LeftPanel />
      <RightPanel />
    </div>
  );
}

function LeftPanel() {
  return (
    <div className="leftPanel">
      <ProfileInfo img={profileImg} name1="Pauline" name2="Ochoa" />
      <SectionTitle label="Contact" />
      <ContactDetails 
        address="Apalit, Pampanga"
        phone="+63 987 654 3201"
        email="pbsochoa.student@ua.edu.ph"
      />
      <SectionTitle label="Skills" />
      <SkillsList 
        skills={[
          "Able to create basic websites using HTML, CSS, JavaScript, and React",
          "Familiar with backend development using Python and Django",
          "Knowledgeable in basic computer networking using Cisco Packet Tracer",
          "Can create and manage simple databases using MySQL or SQLite",
          "Experienced in using Git and GitHub for coding and group projects"
        ]}
      />
    </div>
  );
}

function ProfileInfo(props) {
  return (
    <div className="profileInfo">
      <img src={props.img} alt="Profile" />
      <FullName name={props.name1} />
      <FullName name={props.name2} />
    </div>
  );
}

function FullName(props) {
  return <div className="fullName">{props.name}</div>;
}

function SectionTitle(props) {
  return <div className="sectionTitle">{props.label}</div>;
}

function ContactDetails(props) {
  return (
    <div className="contactDetails">
      <b><strong>Address</strong></b>
      <p>{props.address}</p>
      <b><strong>Phone</strong></b>
      <p>{props.phone}</p>
      <b><strong>Email</strong></b>
      <p>{props.email}</p>
    </div>
  );
}

function SkillsList(props) {
  return (
    <div className="skillsList">
      <ul>
        {props.skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

function RightPanel() {
  return (
    <div className="rightPanel">
      <Intro text="I am a dedicated BS in Information Technology student with hands-on
       experience in web development, backend programming, and basic networking. I have developed my 
       skills through academic projects, internships, and part-time work using modern tools and technologies. 
       I am eager to apply my knowledge in real-world settings while continuing to grow as a future IT professional." />
      <SectionHeader title="Education" />
      <EducationBlock />
      <SectionHeader title="Experience" />
      <ExperienceBlock />
    </div>
  );
}

function Intro(props) {
  return (
    <div className="introText">
      <p>{props.text}</p>
    </div>
  );
}

function SectionHeader(props) {
  return <div className="sectionHeader">{props.title}</div>;
}

function EducationBlock() {
  return (
    <div className="educationBlock">
      <div className="educationDate" />
      <div className="educationDetails">
        <b>Bachelor of Science in Information Technology</b>
        <p>University of the Assumption – 2023 to Present</p>
        <b>Senior High School (STEM Strand)</b>
        <p>Assumpta Technical High School – 2021 to 2023</p>
      </div>
    </div>
  );
}

function ExperienceBlock() {
  return (
    <div className="experienceBlock">
      <ExperienceEntry
        year="2022"
        title="Work Immersion Intern"
        place="Apalit Municipal Hall – MIS Department"
        tasks={[
          "Maintained and updated the municipal website content and basic site layout.",
          "Assisted IT staff in diagnosing and resolving simple network connection problems.",
          "Helped with organizing and backing up office files and documents.",
        ]}
      />
      <ExperienceEntry
        year="2022 - 2023"
        title="Freelance Graphic Designer (Part-time)"
        place="Self-employed / Local Clients"
        tasks={[
          "Created promotional posters and banners for online and printed marketing use.",
          "Designed simple social media graphics using Canva and Adobe Photoshop tools.",
          "Communicated with clients to finalize layouts, colors, and content needs.",
        ]}
      />
      <ExperienceEntry
        year="2024 - Current"
        title="Computer Shop Assistant (Part-time)"
        place="Macabebe Computer Services"
        tasks={[
          "Helped customers with basic PC usage, printing, and scanning documents.",
          "Performed simple maintenance tasks like restarting PCs and organizing wires.",
          "Monitored shop transactions and recorded earnings at the end of the day.",
        ]}
      />
    </div>
  );
}

function ExperienceEntry({ year, title, place, tasks }) {
  return (
    <div className="experienceEntry">
      <div className="experienceDate">{year}</div>
      <div className="experienceDetails">
        <b>{title}</b>
        <p>{place}</p>
        <ul>
          <li>{tasks[0]}</li>
          <li>{tasks[1]}</li>
          <li>{tasks[2]}</li>
        </ul>
      </div>
    </div>
  );
}

export default App;
