const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const db = require("./db"); // import database
const courses = require("./courses"); // import courses

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


// ✅ STEP 4 (Test Query)
// db.query("SELECT * FROM users", (err, result) => {
//   if (err) throw err;
//   console.log("Users:", result);
// });


// ✅ STEP 5 (Login API)
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND password=?";

  db.query(sql, [email, password], (err, result) => {
 console.log(result)

    if (result?.length > 0) {
      res.json({ message: "Login Successful" });
    } else {
      res.json({ message: "Invalid Credentials" });
    }
  });
});

// Register API
app.post("/register", (req, res) => {
    const { username, email, password } = req.body;
    const sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
    db.query(sql, [username, email, password], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Registration failed" });
        }
        res.json({ message: "Registration successful" });
    });
});

app.post('/save-resume', (req, res) => {
    const { userId, resumeData } = req.body;
    // For now, we'll just log the data.
    // In a real application, you would save this to a database.
    console.log(`Saving resume for user ${userId}:`, resumeData);
    res.json({ message: 'Resume data received' });
});

app.post('/ats-score', (req, res) => {
    const { resume, jobDesc } = req.body;

    if (!resume || !jobDesc) {
        return res.status(400).json({ error: 'Resume and Job Description are required.' });
    }

    // Define skill categories and weights
    const hardSkills = [
        // Programming Languages
        'javascript', 'python', 'java', 'c++', 'c#', 'typescript', 'php', 'swift', 'kotlin', 'go', 'rust', 'ruby', 'scala', 'perl',
        // Web Development
        'html', 'css', 'react', 'angular', 'vue.js', 'node.js', 'express.js', 'django', 'flask', 'ruby on rails', 'asp.net', 'jquery', 'bootstrap',
        // Mobile Development
        'ios', 'android', 'react native', 'flutter', 'xamarin',
        // Databases
        'sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'oracle', 'sqlite', 'cassandra', 'elasticsearch',
        // DevOps & Cloud
        'aws', 'azure', 'google cloud', 'gcp', 'docker', 'kubernetes', 'jenkins', 'ansible', 'terraform', 'git', 'svn', 'ci/cd',
        // Data Science & ML
        'pandas', 'numpy', 'scikit-learn', 'tensorflow', 'pytorch', 'keras', 'matplotlib', 'seaborn', 'r', 'spark', 'hadoop',
        // Other
        'api', 'rest', 'graphql', 'json', 'xml', 'oauth', 'jwt', 'websockets', 'linux', 'unix', 'windows server', 'bash', 'powershell',
        "Cyber security"
    ];
    const softSkills = [
        'communication', 'teamwork', 'problem-solving', 'leadership', 'adaptability', 'creativity', 'work ethic', 'time management', 'critical thinking',
        'collaboration', 'agile', 'scrum', 'interpersonal skills', 'emotional intelligence', 'negotiation', 'conflict resolution', 'mentoring'
    ];
    
    const weights = {
        hardSkill: 2,
        softSkill: 1,
        default: 0.5
    };

    const allDefinedSkills = [...new Set([...hardSkills, ...softSkills])];

    const jobDescLower = jobDesc.toLowerCase();
    const resumeLower = resume.toLowerCase();

    // Find which of our defined skills are present in the job description.
    // const jobSkills = allDefinedSkills.filter(skill => {
    //     // Use a regex with word boundaries to match whole words/phrases only.
    //     // This prevents "art" from matching "artificial".
    //     const regex = new RegExp(`\\b${skill.replace('.', '\\.')}\\b`, 'i');
    //     return regex.test(jobDescLower);
    // });

    const jobSkills = allDefinedSkills.filter(skill => {
    const escapedSkill = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escapedSkill}\\b`, 'i');
    return regex.test(jobDescLower);
});
    
    let userScore = 0;
    let maxScore = 0;
    const matchedSkills = [];
    const missingSkills = [];

    jobSkills.forEach(skill => {
        let weight = weights.default;
        if (hardSkills.includes(skill)) {
            weight = weights.hardSkill;
        } else if (softSkills.includes(skill)) {
            weight = weights.softSkill;
        }
        
        maxScore += weight;

        // Use regex for resume matching as well for consistency
        const regex = new RegExp(`\\b${skill.replace('.', '\\.')}\\b`, 'i');
        if (regex.test(resumeLower)) {
            userScore += weight;
            matchedSkills.push(skill);
        } else {
            missingSkills.push(skill);
        }
    });

    const atsScore = maxScore > 0 ? (userScore / maxScore) * 100 : 0;

    const recommendedCourses = [];
    missingSkills.forEach(skill => {
        if (courses[skill]) {
            recommendedCourses.push(...courses[skill]);
        }
    });

    res.json({
        atsScore: Math.round(atsScore),
        matchedSkills,
        missingSkills,
        recommendedCourses
    });
});

app.get('/api/courses', (req, res) => {
    res.json(courses);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});