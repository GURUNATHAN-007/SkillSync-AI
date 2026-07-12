import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "./AIAssistant.css";
import { FaRobot, FaPaperPlane, FaUser, FaPlus } from "react-icons/fa";

export default function AIAssistant() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([
    {
      sender: "ai",
      text: "Hi Guru 👋 I am your SkillSync AI Assistant. Ask me about resume, jobs, AWS, React, interview or career roadmap.",
    },
  ]);

  const quickPrompts = [
    "Improve my resume",
    "Give React interview questions",
    "Suggest AWS roadmap",
    "Prepare HR answers",
    "Find best jobs for me",
    "Improve ATS score",
  ];

  const aiReply = (text) => {
    const lower = text.toLowerCase();

    if (lower.includes("resume")) {
      return "To improve your resume, add measurable achievements, strong action verbs, project impact, skills used, and ATS keywords like React, Django, AWS, MySQL, REST API.";
    }

    if (lower.includes("react")) {
      return "Important React interview topics: components, props, state, hooks, useEffect, routing, API integration, conditional rendering, forms, and performance optimization.";
    }

    if (lower.includes("aws")) {
      return "AWS roadmap: Start with IAM, EC2, S3, VPC, RDS, Lambda, CloudWatch, then learn deployment, security, monitoring, and cost optimization.";
    }

    if (lower.includes("hr")) {
      return "HR answer tip: Keep your answer simple, confident, and project-based. Example: I am interested in this role because it matches my skills in full-stack development and cloud computing.";
    }

    if (lower.includes("job")) {
      return "Based on your skills, suitable roles are Full Stack Developer, React Developer, Python Developer, Cloud Engineer, AWS Intern, and Junior Backend Developer.";
    }

    if (lower.includes("ats")) {
      return "To improve ATS score, include exact job keywords, technical skills, project metrics, internship details, clean formatting, and avoid images or complex tables.";
    }

    return "Good question. I recommend connecting your answer with your skills, internship experience, and projects like SkillSync AI, Library Management System, and AWS cloud work.";
  };

  const sendMessage = (customText) => {
    const text = customText || message;

    if (!text.trim()) return;

    const userMsg = {
      sender: "user",
      text,
    };

    const botMsg = {
      sender: "ai",
      text: aiReply(text),
    };

    setChats((prev) => [...prev, userMsg, botMsg]);
    setMessage("");
  };

  return (
    <DashboardLayout>
      <div className="ai-page">
        <aside className="ai-chat-sidebar">
          <div className="ai-sidebar-header">
            <h2>AI Chats</h2>
            <button>
              <FaPlus />
            </button>
          </div>

          <div className="ai-history active">Resume Review</div>
          <div className="ai-history">Interview Prep</div>
          <div className="ai-history">AWS Roadmap</div>
          <div className="ai-history">React Help</div>
          <div className="ai-history">Career Advice</div>
        </aside>

        <section className="ai-chat-area">
          <div className="ai-chat-header">
            <div>
              <p>SKILLSYNC AI ASSISTANT</p>
              <h1>Career AI Assistant</h1>
            </div>

            <div className="ai-bot-icon">
              <FaRobot />
            </div>
          </div>

          <div className="quick-prompts">
            {quickPrompts.map((prompt) => (
              <button key={prompt} onClick={() => sendMessage(prompt)}>
                {prompt}
              </button>
            ))}
          </div>

          <div className="chat-box">
            {chats.map((chat, index) => (
              <div
                key={index}
                className={
                  chat.sender === "user"
                    ? "chat-message user-message"
                    : "chat-message ai-message"
                }
              >
                <div className="message-icon">
                  {chat.sender === "user" ? <FaUser /> : <FaRobot />}
                </div>

                <div className="message-bubble">{chat.text}</div>
              </div>
            ))}
          </div>

          <div className="chat-input-area">
            <input
              type="text"
              placeholder="Ask about resume, jobs, interview, AWS, React..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />

            <button onClick={() => sendMessage()}>
              <FaPaperPlane />
            </button>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
