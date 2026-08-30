import { useState, useCallback } from 'react';

export function useClaude() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const send = useCallback(async (messages) => {
    setLoading(true);
    setError(null);

    try {
      // Demo mode: no API, no internet, no API key required
      await new Promise(resolve => setTimeout(resolve, 1000));

      const text = messages[messages.length - 1]?.content || '';
      const lower = text.toLowerCase();

      if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
        return `## ⚡ Job Agent — Demo Mode

Hello! 👋

I'm your Job Application Agent. I'm currently running locally in **Demo Mode**, so no Anthropic API key is required.

Try asking me:
- Find internships
- Analyze a company
- Apply to a company
- Tailor my resume
- Show tracker`;
      }

      if (lower.includes('internship') || lower.includes('find')) {
        return `## 🔍 Internship Search — Demo Mode

Here are some example matches based on your profile:

**1. Software Engineer Intern**
- Match: 92%
- Location: Bangalore / Remote
- Skills: JavaScript, React, Node.js

**2. AI/ML Engineering Intern**
- Match: 86%
- Location: Remote
- Skills: Python, AI, Machine Learning

**3. Full-Stack Developer Intern**
- Match: 84%
- Location: Bangalore
- Skills: React, Node.js, MongoDB

⚡ This is Demo Mode. Real-time job searching will require connecting an external service later.`;
      }

      if (lower.includes('resume') || lower.includes('cv')) {
        return `## 📄 Resume Analysis — Demo Mode

**Overall assessment: 7.8/10**

### Strengths
- Information Science & Engineering background
- Multiple software projects
- Java, Python and C/C++ experience
- Good foundation for software engineering internships

### Improve
- Add measurable project results
- Highlight GitHub repositories
- Add relevant technical keywords
- Keep the resume to one page

⚡ This is a simulated AI analysis.`;
      }

      if (lower.includes('analyze') || lower.includes('analysis')) {
        return `## 🧠 Company Analysis — Demo Mode

**Eligibility:** Likely eligible

**Technical Match:** 82%

**Recommended skills to highlight:**
- Java
- Python
- React
- SQL
- Git/GitHub
- Data Structures & Algorithms

**Recommendation:** Apply.

⚡ This is a simulated analysis because the app is running without an AI API.`;
      }

      if (lower.includes('apply')) {
        return `## 📨 Application Package — Demo Mode

### Recommended approach

**Resume**
- Highlight your strongest software projects
- Put technical skills near the top
- Emphasize measurable results

**Application answer**
Focus on your ability to learn quickly, build projects independently, and contribute to real engineering teams.

**Next step**
Add the company to your Application Tracker.

⚡ Demo Mode response.`;
      }

      if (lower.includes('tailor')) {
        return `## 📄 Resume Tailoring — Demo Mode

### Suggested changes

**Technical Skills**
Java • Python • C/C++ • React • Node.js • SQL • Git

**Project emphasis**
1. Lead with your strongest software project
2. Quantify the project impact
3. Mention technologies used
4. Link the GitHub repository

⚡ A real Claude-powered version can generate company-specific resume content later.`;
      }

      return `## ⚡ Job Agent — Demo Mode

I received your message:

> ${text}

Your Job Agent is working correctly without an API key.

Try:
**"Find internships"**
**"Analyze this company"**
**"Analyze my resume"**
**"Tailor my resume"**
**"Apply to this company"**`;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { send, loading, error };
}