// Content moderation service to detect toxic/inappropriate content

// List of inappropriate words (add more as needed)
const toxicWords = [
  // Profanity
  "fuck", "shit", "bitch", "asshole", "damn", "bastard", "crap", "dick", "pussy", "cock",
  // Hate speech
  "hate", "kill", "death", "murder", "terrorist", "nazi", "racist",
  // Inappropriate content
  "porn", "sex", "nude", "naked", "drugs", "cocaine", "heroin", "meth",
  // Add more words as needed
];

// Variations and common bypasses
const toxicPatterns = [
  /f+u+c+k+/gi,
  /s+h+i+t+/gi,
  /b+i+t+c+h+/gi,
  /a+s+s+h+o+l+e+/gi,
  /d+a+m+n+/gi,
  /k+i+l+l+/gi,
  /h+a+t+e+/gi,
  /d+e+a+t+h+/gi,
  /m+u+r+d+e+r+/gi,
  /p+o+r+n+/gi,
  /d+r+u+g+s+/gi,
  // Leetspeak variations
  /f[u4]ck/gi,
  /sh[i1]t/gi,
  /b[i1]tch/gi,
  /k[i1]ll/gi,
];

interface ModerationResult {
  isToxic: boolean;
  detectedWords: string[];
  message: string;
}

export function moderateContent(text: string): ModerationResult {
  const detectedWords: string[] = [];
  const lowerText = text.toLowerCase();
  
  // Check for exact toxic words
  toxicWords.forEach(word => {
    if (lowerText.includes(word)) {
      detectedWords.push(word);
    }
  });
  
  // Check for patterns
  toxicPatterns.forEach(pattern => {
    const matches = text.match(pattern);
    if (matches) {
      detectedWords.push(...matches);
    }
  });
  
  // Remove duplicates
  const uniqueDetectedWords = [...new Set(detectedWords)];
  
  return {
    isToxic: uniqueDetectedWords.length > 0,
    detectedWords: uniqueDetectedWords,
    message: uniqueDetectedWords.length > 0 
      ? "Your message contains inappropriate language and cannot be sent."
      : "Content is appropriate",
  };
}

// Report toxic content to admin
export interface ToxicReport {
  id: string;
  userId: string;
  userName: string;
  content: string;
  detectedWords: string[];
  timestamp: string;
  location: "chat" | "ai-mentor" | "post" | "comment";
}

const reportedContent: ToxicReport[] = [];

export function reportToxicContent(
  userId: string,
  userName: string,
  content: string,
  detectedWords: string[],
  location: ToxicReport["location"]
): void {
  const report: ToxicReport = {
    id: `report_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    userId,
    userName,
    content,
    detectedWords,
    timestamp: new Date().toISOString(),
    location,
  };
  
  reportedContent.push(report);
  
  // In production, this would send to your backend
  console.warn("🚨 TOXIC CONTENT REPORTED:", report);
  
  // You could also send to your Flask backend
  // fetch('/api/reports/toxic', { method: 'POST', body: JSON.stringify(report) });
}

export function getReportedContent(): ToxicReport[] {
  return reportedContent;
}

export function clearReports(): void {
  reportedContent.length = 0;
}
