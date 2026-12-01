/**
 * LongLe Dev V3 — Centralized Site, Profile & Contact Configuration
 * Edit your personal information, portrait image path, skills, timeline,
 * recent updates, and social/contact destinations in this single file.
 */
window.LONGLE_CONFIG = {
  brand: {
    name: "LongLe Dev",
    initials: "LL",
    tagline: "Personal Workspace",
    footerNote: "LongLe Dev — Personal Developer Portfolio & Product Showcase"
  },

  /**
   * ABOUT ME — Edit these fields whenever you are ready.
   * Leave a field as "" to display the clean editable placeholder state.
   */
  profile: {
    fullName: "Long Le",
    nickname: "",
    location: "",
    education: "",
    mainInterests: "",
    // To add your photo: place it in assets/images/portrait.jpg and set portraitSrc to "assets/images/portrait.jpg"
    portraitSrc: "",
    portraitAlt: "Portrait of Long Le",
    storyEn:
      "Hi, I'm Long Le. LongLe Dev is my personal developer workspace where I build and experiment with independent digital products — from browser games to tools and learning platforms. You can customize this introduction directly in js/config.js.",
    storyVi:
      "Xin chào, mình là Long Le. LongLe Dev là không gian cá nhân nơi mình tự tay thiết kế, thử nghiệm và phát triển các sản phẩm số độc lập — từ trò chơi trên trình duyệt đến công cụ hỗ trợ và nền tảng học tập. Bạn có thể chỉnh sửa đoạn giới thiệu này trực tiếp trong tệp js/config.js.",
    // Add your confirmed skills/technologies here (replace placeholders when ready)
    skills: [
      { label: "[Add Technology]", isPlaceholder: true },
      { label: "[Add Language]", isPlaceholder: true },
      { label: "[Add Framework / Tool]", isPlaceholder: true },
      { label: "[Add Creative Skill]", isPlaceholder: true }
    ],
    interests: [
      { name: "Programming", vi: "Lập trình & xây dựng phần mềm", icon: "code" },
      { name: "Technology", vi: "Công nghệ & sản phẩm số", icon: "cpu" },
      { name: "Game Development", vi: "Phát triển trò chơi", icon: "gamepad" },
      { name: "Creative Projects", vi: "Dự án sáng tạo độc lập", icon: "sparkles" }
    ],
    // Fill in real milestones when ready; leave empty to display the clean template slots
    journey: []
  },

  /**
   * RECENT UPDATES — Add real update entries here in the future:
   * { date: "YYYY-MM-DD", project: "Project Name", textEn: "...", textVi: "..." }
   */
  recentUpdates: [],

  /**
   * CONTACT CHANNELS — Paste your real URLs or mailto: address when ready.
   * Empty strings automatically show "Link coming soon" with no broken links.
   */
  contacts: [
    {
      id: "facebook",
      platform: "Facebook",
      descriptionEn: "Follow personal updates, product previews, and casual dev notes.",
      descriptionVi: "Theo dõi cập nhật cá nhân, bản xem trước dự án và ghi chú phát triển.",
      url: "",
      icon: "facebook"
    },
    {
      id: "tiktok",
      platform: "TikTok",
      descriptionEn: "Short-form clips showcasing experiments, UI concepts, and game builds.",
      descriptionVi: "Video ngắn chia sẻ thử nghiệm giao diện, ý tưởng sáng tạo và bản dựng game.",
      url: "",
      icon: "tiktok"
    },
    {
      id: "telegram",
      platform: "Telegram",
      descriptionEn: "Direct chat for quick conversations, feedback, and collaboration.",
      descriptionVi: "Nhắn tin trực tiếp để trao đổi nhanh, góp ý sản phẩm và kết nối.",
      url: "",
      icon: "telegram"
    },
    {
      id: "email",
      platform: "Email",
      descriptionEn: "Reach out for project inquiries, ideas, or formal communication.",
      descriptionVi: "Liên hệ qua email cho các trao đổi công việc, ý tưởng hoặc hợp tác.",
      url: "",
      icon: "email"
    }
  ]
};
