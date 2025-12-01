export interface AgentMessage {
    role: "system" | "assistant" | "user";
    content: string;
  }
  