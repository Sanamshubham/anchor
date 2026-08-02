import { importedMarketData } from './importedMarketData';

const baseAnchorData = {
  "Alabama": {
    emoji: "🏛️",
    image: "se21-thirupathi.jpg",
    description: "South East region",
    details: [
      {
        title: "Road Clearance - 16 FT ",
        code: " 16 FT IN REAR & 18 FT IN CROSSING ",
        icon: "📏"
      },
         {
        title: "Note ",
        code: "1 DG ATTACHED IN ANCHOR 1   SIZE - 6M",
        icon: "📏"
      },
      {
        title: "Guy Size < 12M",
        code: "SRW-C7",
        icon: "⬇️",
        description: "Use SRW-C7 if Guy size is less than 12M."
      },
      {
        title: "Guy Size 12M - 18M",
        code: "SRW-C6",
        icon: "↕️",
        description: "Use SRW-C6 for Guy size >12M to 18M."
      },
      {
        title: "Guy Size 18M - 32M",
        code: "SRW-C3",
        icon: "⬆️",
        description: "Use SRW-C3 for Guy size >18M to 32M."
      },
      {
        title: "Anchor - 1MR1",
        code: "SRW-C7",
        icon: "🔗",
        type: "anchor"
      },
      {
        title: "Anchor - 2MR1",
        code: "SRW-C6",
        icon: "🔗",
        type: "anchor"
      },
      {
        title: "Anchor - 3MR1",
        code: "SRW-C3",
        icon: "🔗",
        type: "anchor"
      },
      {
        title: "Down Guy",
        code: "GUY-DOWN",
        icon: "📍",
        type: "downguy"
      }
    ]
  },

  "Louisiana": {
    emoji: "🏛️",
    image: "se21-thirupathi.jpg",
    description: "South East region",
    details: [
      {
        title: "Road Clearance ",
        code: " 18 FT ",
        icon: "📏"
      },
         {
        title: "Note ",
        code: "",
        icon: "📏"
      },
      {
        title: "Guy Size < 12M",
        code: "SRW-C7",
        icon: "⬇️",
        description: "Use SRW-C7 if Guy size is less than 12M."
      },
      {
        title: "Guy Size 12M - 18M",
        code: "SRW-C6",
        icon: "↕️",
        description: "Use SRW-C6 for Guy size >12M to 18M."
      },
      {
        title: "Guy Size 18M - 32M",
        code: "SRW-C3",
        icon: "⬆️",
        description: "Use SRW-C3 for Guy size >18M to 32M."
      },
      {
        title: "Anchor - 1MR1",
        code: "SRW-C7",
        icon: "🔗",
        type: "anchor"
      },
      {
        title: "Anchor - 2MR1",
        code: "SRW-C6",
        icon: "🔗",
        type: "anchor"
      },
      {
        title: "Anchor - 3MR1",
        code: "SRW-C3",
        icon: "🔗",
        type: "anchor"
      },
      {
        title: "Down Guy",
        code: "GUY-DOWN",
        icon: "📍",
        type: "downguy"
      }
    ]
  },

"Ohio": {
    emoji: "⭐",
    image: "ohio.jpg",
    description: "Ohio region",
    details: [
      {
        title: "Road Clearance",
        code: "18 FT",
        icon: "📏"
      },
      {
        title: "Note",
        code: "New anchor propose 1MR1 And  Cleveland for anchor-ANC-HELIX-10",
        icon: "📝"
      },
      {
        title: "Guy Size < 12M",
        code: "MR3-5/8",
        icon: "⬇️",
        description: "Use MR3-5/8 if Guy size is less than 12M."
      },
      {
        title: "Guy Size 12M - 18M",
        code: "MR2-3/4",
        icon: "↕️",
        description: "Use MR2-3/4 for Guy size >12M to 18M."
      },
      {
        title: "Guy Size 18M - 32M",
        code: "MR1-1",
        icon: "⬆️",
        description: "Use MR1-1 for Guy size >18M to 32M."
      }
    ]
  },
  

  "Arkansas": {
    emoji: "⭐",
    image: "arkansas.jpg",
    description: "Arkansas region",
    details: [
      {
        title: "Road Clearance",
        code: "18 FT",
        icon: "📏"
      },
      {
        title: "Note",
        code: "New anchor propose ANC-EXP-5/8",
        icon: "📝"
      },
      {
        title: "Guy Size < 12M",
        code: "MR3-5/8",
        icon: "⬇️",
        description: "Use MR3-5/8 if Guy size is less than 12M."
      },
      {
        title: "Guy Size 12M - 18M",
        code: "MR2-3/4",
        icon: "↕️",
        description: "Use MR2-3/4 for Guy size >12M to 18M."
      },
      {
        title: "Guy Size 18M - 32M",
        code: "MR1-1",
        icon: "⬆️",
        description: "Use MR1-1 for Guy size >18M to 32M."
      }
    ]
  },

  "Georgia": {
    emoji: "🍑",
    image: "georgia.jpg",
    description: "Georgia region",
    details: [
      {
        title: "Road Clearance",
        code: "18 FT",
        icon: "📏"
      },
      {
        title: "Note",
        code: "New Anchor Propose - 1MR1",
        icon: "📝"
      },
      {
        title: "Guy Size < 12M",
        code: "1MR1",
        icon: "⬇️",
        description: "Use 1MR1 if Guy size is less than 12M."
      },
      {
        title: "Guy Size 12M - 18M",
        code: "2MR1",
        icon: "↕️",
        description: "Use 2MR1 for Guy size >12M to 18M."
      },
      {
        title: "Guy Size 18M - 32M",
        code: "3MR1",
        icon: "⬆️",
        description: "Use 3MR1 for Guy size >18M to 32M."
      },
      {
        title: "Anchor - 3MR1",
        code: "3MR1",
        icon: "🔗",
        type: "anchor"
      },
      {
        title: "Anchor - 2MR1",
        code: "2MR1",
        icon: "🔗",
        type: "anchor"
      },
      {
        title: "Anchor - 1MR1",
        code: "1MR1",
        icon: "🔗",
        type: "anchor"
      },
      {
        title: "Down Guy",
        code: "GUY-DOWN",
        icon: "📍",
        type: "downguy"
      }
    ]
  },

  "California": {
    emoji: "🌴",
    image: "california.jpg",
    description: "California region",
    details: [
      {
        title: "Road Clearance",
        code: "18 FT",
        icon: "📏"
      },
      {
        title: "Note",
        code: "New Anchor Propose - 1MR1",
        icon: "📝"
      },
      {
        title: "Guy Size < 12M",
        code: "1MR1",
        icon: "⬇️",
        description: "Use 1MR1 if Guy size is less than 12M."
      },
      {
        title: "Guy Size 12M - 18M",
        code: "2MR1",
        icon: "↕️",
        description: "Use 2MR1 for Guy size >12M to 18M."
      },
      {
        title: "Guy Size 18M - 32M",
        code: "3MR1",
        icon: "⬆️",
        description: "Use 3MR1 for Guy size >18M to 32M."
      },
      {
        title: "Anchor - 3MR1",
        code: "3MR1",
        icon: "🔗",
        type: "anchor"
      },
      {
        title: "Anchor - 2MR1",
        code: "2MR1",
        icon: "🔗",
        type: "anchor"
      },
      {
        title: "Anchor - 1MR1",
        code: "1MR1",
        icon: "🔗",
        type: "anchor"
      },
      {
        title: "Down Guy",
        code: "GUY-DOWN",
        icon: "📍",
        type: "downguy"
      }
    ]
  }
};

export const anchorData = Object.fromEntries(
  Object.keys({
    ...baseAnchorData,
    ...importedMarketData
  }).map((marketName) => {
    const base = baseAnchorData[marketName] || {};
    const imported = importedMarketData[marketName] || {};

    return [marketName, {
      emoji: imported.emoji || base.emoji,
      image: imported.image || base.image,
      description: imported.description || base.description,
      details: [
        ...(base.details || []),
        ...(imported.details || [])
      ]
    }];
  })
);
