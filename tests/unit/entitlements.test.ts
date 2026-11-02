import { describe, expect, it } from "vitest";
import { getEntitlements } from "@/lib/entitlements";
import type { Profile } from "@/lib/repo/types";

const base: Profile = { id: "u", email: "u@x.nl", fullName: "U", company: "", role: "member", plan: "explore", avatarUrl: null, onboardingCompleted: true, weeklyGoal: 3, learningReminders: false, certificatePublic: true, foundingMember: false, status: "active" };

describe("entitlements", () => {
  it("explore: free lessons only, no quizzes, no visibility", () => {
    const e = getEntitlements(base);
    expect(e.paid).toBe(false);
    expect(e.canAccessCourse({ free: true })).toBe(true);
    expect(e.canAccessCourse({})).toBe(false);
    expect(e.canTakeQuizzes).toBe(false);
    expect(e.canUseVisibility).toBe(false);
    expect(e.automatedAuditsPerDay).toBe(1);
  });
  it("ahead: all courses and basic visibility; pro adds advanced", () => {
    const ahead = getEntitlements({ ...base, plan: "ahead" });
    expect(ahead.canAccessCourse({})).toBe(true);
    expect(ahead.canUseVisibility).toBe(true);
    expect(ahead.canUseAdvancedVisibility).toBe(false);
    expect(ahead.visibilityQueryLimit).toBe(20);
    const pro = getEntitlements({ ...base, plan: "ahead-pro" });
    expect(pro.canUseAdvancedVisibility).toBe(true);
    expect(pro.visibilityQueryLimit).toBe(50);
    expect(pro.canUseProLabs).toBe(true);
  });
  it("suspended accounts lose everything, even free lessons", () => {
    const e = getEntitlements({ ...base, plan: "ahead-pro", status: "suspended" });
    expect(e.active).toBe(false);
    expect(e.paid).toBe(false);
    expect(e.canAccessCourse({ free: true })).toBe(false);
  });
  it("anonymous is treated as explore", () => {
    expect(getEntitlements(null).plan).toBe("explore");
  });
  it("teams can manage the team", () => {
    expect(getEntitlements({ ...base, plan: "teams" }).canManageTeam).toBe(true);
    expect(getEntitlements({ ...base, plan: "ahead" }).canManageTeam).toBe(false);
  });
});
