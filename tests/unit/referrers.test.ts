import { describe, expect, it } from "vitest";
import { classifyReferrer, sourceName } from "@/lib/visibility/referrers";

describe("AI referrer classification", () => {
  it("recognises the major assistants, including subdomains", () => {
    expect(classifyReferrer("https://chatgpt.com/").source).toBe("chatgpt");
    expect(classifyReferrer("https://www.perplexity.ai/search?q=x").source).toBe("perplexity");
    expect(classifyReferrer("https://copilot.microsoft.com/chats/1").source).toBe("copilot");
    expect(classifyReferrer("https://gemini.google.com/app").source).toBe("gemini");
    expect(classifyReferrer("claude.ai").source).toBe("claude");
  });
  it("matches host+path patterns only on that path", () => {
    expect(classifyReferrer("https://www.bing.com/chat?q=x").source).toBe("copilot");
    expect(classifyReferrer("https://www.bing.com/search?q=x").source).toBe("other");
  });
  it("does not misclassify look-alike hosts", () => {
    expect(classifyReferrer("https://notchatgpt.com/").source).toBe("other");
    expect(classifyReferrer("https://google.com/").source).toBe("other");
  });
  it("handles empty and garbage input", () => {
    expect(classifyReferrer("").source).toBe("direct");
    expect(classifyReferrer(null).source).toBe("direct");
    expect(classifyReferrer("::::").source).toBe("other");
  });
  it("labels sources", () => {
    expect(sourceName("chatgpt")).toBe("ChatGPT");
    expect(sourceName("direct")).toBe("Direct");
  });
});
