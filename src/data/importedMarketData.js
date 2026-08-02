const rawImportedMarketData = {
  "FOB Market Guidelines": {
    emoji: "📘",
    image: "fob-market.jpg",
    description: "Common templates and fielding rules for all markets",
    details: [
      {
        title: "Template Usage",
        code: "Use IQGEO pole details and street typical templates",
        icon: "🧾",
        description: "Use the approved templates and only use the delimiters ' : ' or ' - '."
      },
      {
        title: "Road Clearance",
        code: "Mention road clearance in span instead of notes",
        icon: "🛣️",
        description: "Road clearance should be captured in the span details rather than as a free note."
      },
      {
        title: "EVQI / F3 Notes",
        code: "Capture drop path status, type, length, access point, and pictures",
        icon: "📸",
        description: "Document drop path details, building access, ATT drop fed cases, and FDF verification."
      },
      {
        title: "Field Responsibilities",
        code: "Update address scrub, notes, and timestamped photos",
        icon: "🧭",
        description: "Verify addresses, update QGIS/IQGEO notes, and provide timestamped photos for deviations and MDU cases."
      },
      {
        title: "Path Restrictions",
        code: "Avoid aerial under high transmission lines and interstate crossings",
        icon: "⚠️",
        description: "Use buried crossings where aerial is not feasible or prohibited."
      }
    ]
  },

  "Ohio": {
    emoji: "🧭",
    image: "ohio.jpg",
    description: "Ohio market fielding guidance",
    details: [
      {
        title: "Preferred Path",
        code: "Aerial is first preference",
        icon: "🛣️",
        description: "Preferred path is aerial unless field conditions or access issues make it infeasible."
      },
      {
        title: "Rear Pole HOA",
        code: "Minimum HOA 9 ft for rear poles",
        icon: "📏",
        description: "If the pole is in the rear, maintain at least 9 ft HOA."
      },
      {
        title: "City Notes",
        code: "Toledo and Cleveland special handling",
        icon: "🏙️",
        description: "Toledo may require new strand placement for self-support and lead cables; Cleveland marking should be non-accessible when poles are inaccessible."
      },
      {
        title: "Clearance Rule",
        code: "Use engineering judgement for span length",
        icon: "⚖️",
        description: "Span distance is based on sag, clearance, distance, and HOA; contact ATT if needed."
      },
      {
        title: "Access / Clarification",
        code: "Raise query if rear aerial/buried access is blocked",
        icon: "❓",
        description: "If rear pole data cannot be collected due to no access, raise a clarification or consider front ROW fielding."
      }
    ]
  },

  "North Carolina": {
    emoji: "🌲",
    image: "north-carolina.jpg",
    description: "North Carolina fielding guidance",
    details: [
      {
        title: "Path Preference",
        code: "Aerial if existing aerial; buried if existing buried",
        icon: "🧭",
        description: "Follow existing path type unless engineering judgement requires a deviation."
      },
      {
        title: "Overlash Rule",
        code: "No overlash for lead cables; self-support only where clearances allow",
        icon: "🔗",
        description: "Overlash is not allowed for lead cables and is limited by clearance rules."
      },
      {
        title: "Buried Placement",
        code: "Trench where feasible; bore under roads and waterways",
        icon: "🪨",
        description: "Use trenching when feasible and directional bore for crossings and creek locations."
      },
      {
        title: "ROW / Tie-in Rules",
        code: "Keep cable closer to ROW and provide tie-ins",
        icon: "📏",
        description: "Prefer 2 ft from ROW, with 3 ft from BOC/EOP in Cary and field tie-ins for ditches and utilities."
      },
      {
        title: "Field Notes",
        code: "Need creek crossing photos, tree trimming, and pole ownership",
        icon: "📸",
        description: "Provide field photos, creek details, tree trimming notes, and pole ownership information."
      }
    ]
  },

  "Georgia": {
    emoji: "🍑",
    image: "georgia.jpg",
    description: "Georgia market fielding guidance",
    details: [
      {
        title: "Path Preference",
        code: "Buried if buried; aerial if aerial",
        icon: "🧭",
        description: "Follow the existing path type and allow engineered exceptions only when justified."
      },
      {
        title: "New Strand",
        code: "New strand allowed where pole access is available",
        icon: "🪢",
        description: "Place new strand for aerial if there are no constructability issues."
      },
      {
        title: "Clearance Rule",
        code: "No overlash for lead cables; self-support only where clearances allow",
        icon: "⚖️",
        description: "Overlash is not allowed on lead cables and should be avoided where ADSS or clearances are a problem."
      },
      {
        title: "Permit Notes",
        code: "Cities require extra photos and clearance requirements",
        icon: "🏙️",
        description: "Alpharetta, Atlanta, Lawrenceville, and Thomas County each have city-specific permit and spacing requirements."
      },
      {
        title: "Pole Data",
        code: "OCALC and birthmark photos required for Shawnee and all poles",
        icon: "📸",
        description: "Collect pole ownership, birthmark photos, and OCALC data where required."
      }
    ]
  },

  "Illinois": {
    emoji: "🏙️",
    image: "illinois.jpg",
    description: "Illinois market fielding guidance",
    details: [
      {
        title: "Preferred Path",
        code: "Aerial overlash or new strand; buried if anchor placement not possible",
        icon: "🛣️",
        description: "Use aerial overlash or new strand where feasible, otherwise switch to buried."
      },
      {
        title: "Easement Rule",
        code: "Follow existing utility easements; confirm ATT for deviations",
        icon: "🧾",
        description: "Do not place cable in private property without AT&T confirmation."
      },
      {
        title: "Rear Access",
        code: "If rear access is blocked, use best available field data and confirm with ATT",
        icon: "🔍",
        description: "If the rear path is inaccessible, collect the best possible field evidence and check with ATT."
      },
      {
        title: "Field Photos",
        code: "Provide images of PFP, SAI, and existing structures",
        icon: "📸",
        description: "Capture PFP, SAI, and utility marker photos with clear visibility."
      },
      {
        title: "Pole Ownership",
        code: "Pole ownership must be FO or CO, not JO",
        icon: "🏗️",
        description: "Pole ownership must be explicitly recorded as FO or CO."
      }
    ]
  },

  "Florida": {
    emoji: "☀️",
    image: "florida.jpg",
    description: "Florida market fielding guidance",
    details: [
      {
        title: "Path Preference",
        code: "Aerial or buried depending on utility and city rules",
        icon: "🧭",
        description: "Use aerial or buried based on field conditions and local restrictions."
      },
      {
        title: "City Rules",
        code: "Jupiter, Orlando, and Clay Electric special cases",
        icon: "🏙️",
        description: "Jupiter prohibits new aerial placement; Orlando requires direct bore; Clay Electric poles are not to be attached."
      },
      {
        title: "ROW Rule",
        code: "Keep route closer to ROW and maintain minimum 2 ft",
        icon: "📏",
        description: "Maintain minimum 2 ft from ROW when feasible and stay in grass areas where possible."
      },
      {
        title: "Permit / Photos",
        code: "FDOT and Orlando require extra route photos",
        icon: "📸",
        description: "FDOT and Orlando jobs need additional photos along the route."
      },
      {
        title: "Pole Data",
        code: "Identify pole ownership from field for all poles",
        icon: "🏗️",
        description: "Collect pole ownership data from all poles in the area."
      }
    ]
  },

  "Alabama": {
    emoji: "🏛️",
    image: "alabama.jpg",
    description: "Alabama market fielding guidance",
    details: [
      {
        title: "Path Preference",
        code: "Buried first option in coastal areas; aerial only when justified",
        icon: "🧭",
        description: "Buried placement is often preferred because of coastal wind exposure."
      },
      {
        title: "Overlash Rule",
        code: "No lead cable overlash; new strand for aerial where suitable",
        icon: "🔗",
        description: "Do not overlash lead cables; use new strand for aerial."
      },
      {
        title: "ROW Rule",
        code: "Keep route near ROW; maintain minimum 2 ft and 5 ft where required",
        icon: "📏",
        description: "Maintain minimum 2 ft from ROW and 5 ft in specific jurisdictions."
      },
      {
        title: "Crossing / Structures",
        code: "Capture canal, culvert, bridge, and ditch details",
        icon: "🌊",
        description: "Capture culvert size, ditch distance, and water crossing details."
      },
      {
        title: "Pole Data",
        code: "Pole ownership must be FO or CO and field photos are required",
        icon: "📸",
        description: "Provide pole ownership details and required photos for the route."
      }
    ]
  },

  "El Paso": {
    emoji: "🌵",
    image: "el-paso.jpg",
    description: "El Paso market fielding guidance",
    details: [
      {
        title: "Preferred Path",
        code: "Aerial preferred; buried front-of-street when needed",
        icon: "🛣️",
        description: "Aerial is preferred, but front-side buried placement may be used where required."
      },
      {
        title: "Pole Restrictions",
        code: "Only El Paso Electric poles are acceptable; permit required",
        icon: "🏗️",
        description: "Only El Paso Electric poles should be used for attachment and a permit is required."
      },
      {
        title: "Access / Loop",
        code: "If no permission, leave a 100 ft loop with enough fiber",
        icon: "🔁",
        description: "If HOA or property access is denied, leave a loop for future use."
      },
      {
        title: "Crossing Rule",
        code: "Avoid transmission line poles and crossings where possible",
        icon: "⚠️",
        description: "Avoid transmission long-line poles and other non-feasible crossings."
      },
      {
        title: "Clarification",
        code: "Reach out to ATT for approval if rear access is blocked",
        icon: "❓",
        description: "If rear access is blocked, obtain approval from ATT rather than assuming a path."
      }
    ]
  },

  "Louisiana": {
    emoji: "🌊",
    image: "louisiana.jpg",
    description: "Louisiana market fielding guidance",
    details: [
      {
        title: "Path Preference",
        code: "Aerial or buried based on field and easement conditions",
        icon: "🧭",
        description: "Follow the existing path type where possible and adjust for easements and constructability."
      },
      {
        title: "ROW Rule",
        code: "Keep route close to ROW and maintain spacing for roads and rail",
        icon: "📏",
        description: "Maintain minimum 16 ft for parallel roads, 18 ft for crossings, 20 ft for DOT roads, and 24 ft for rail crossings."
      },
      {
        title: "Shreveport Note",
        code: "Cable should be placed 1 ft from ROW",
        icon: "🛣️",
        description: "Shreveport-specific placement should be 1 ft from ROW."
      },
      {
        title: "Crossing / Structures",
        code: "Capture culvert, canal, and bridge details",
        icon: "🌊",
        description: "List culvert type, size, water basin depth, and bridge width."
      },
      {
        title: "Pole Ownership",
        code: "Pole ownership must be FO or CO",
        icon: "🏗️",
        description: "Pole ownership should be identified from the field for all poles."
      }
    ]
  },

  "California": {
    emoji: "🌴",
    image: "california.jpg",
    description: "California market fielding guidance",
    details: [
      {
        title: "Buried Guidance",
        code: "Provide pedestal, conduit, and DWID information",
        icon: "📦",
        description: "Field engineers should provide existing pedestal locations, available conduits, and DWID information."
      },
      {
        title: "Path Preference",
        code: "Aerial preferred; buried lot-to-lot where needed",
        icon: "🛣️",
        description: "Aerial is preferred, while buried paths should be proposed lot-to-lot when necessary."
      },
      {
        title: "Street Typical",
        code: "Provide street typicals for buried sections",
        icon: "🧾",
        description: "Street typical details should be captured for all buried placements."
      },
      {
        title: "Structure Verification",
        code: "Capture MH, HH, PED, and DWID details with images",
        icon: "📸",
        description: "Provide images for pedestals and note the size and condition of handholes and pull boxes."
      },
      {
        title: "PFP / SAI",
        code: "Provide dimensions for PFP and SAI",
        icon: "📐",
        description: "Capture the length, width, and height of PFP and SAI structures."
      }
    ]
  },

  "Missouri": {
    emoji: "🧱",
    image: "missouri.jpg",
    description: "Missouri market fielding guidance",
    details: [
      {
        title: "Aerial Rule",
        code: "No new strand; aerial overlash only",
        icon: "🪢",
        description: "New strand is not allowed; use overlash where feasible."
      },
      {
        title: "Lead Cable",
        code: "No overlash or new strand on lead cable",
        icon: "⚠️",
        description: "Lead cable paths should follow existing conditions without overlash or new strand."
      },
      {
        title: "Buried Rule",
        code: "Follow existing utilities and use front easement or ROW if rear is not feasible",
        icon: "🧭",
        description: "If rear placement is not constructible, shift to front easement or ROW."
      },
      {
        title: "Deviation Requirement",
        code: "Provide images and reasons for rear deviations",
        icon: "📸",
        description: "Any constructable or inaccessible rear placement deviation must include images and reasons."
      },
      {
        title: "Pole Ownership",
        code: "Identify pole ownership from the field",
        icon: "🏗️",
        description: "Collect pole ownership information for all poles."
      }
    ]
  },

  "Arkansas": {
    emoji: "🧭",
    image: "arkansas.jpg",
    description: "Arkansas market fielding guidance",
    details: [
      {
        title: "Aerial Rule",
        code: "Aerial overlash; new strand only on approved utilities",
        icon: "🪢",
        description: "Aerial overlash is allowed, but new strand placement is limited to the approved utility poles."
      },
      {
        title: "Lead Cable",
        code: "No overlash on lead cable",
        icon: "⚠️",
        description: "Lead cable paths should not be overlashed."
      },
      {
        title: "Approval",
        code: "New strand placement needs ATT approval",
        icon: "✅",
        description: "Any new strand placement must be confirmed with ATT."
      },
      {
        title: "Buried / Easement",
        code: "Use front easement or ROW when rear placements are not feasible",
        icon: "🧭",
        description: "If rear placement is not available, shift to front easement or ROW with justification."
      },
      {
        title: "Utility Specifics",
        code: "Many cooperatives only allow overlash",
        icon: "⚡",
        description: "Several utilities only permit overlash, while some allow both new strand and overlash."
      }
    ]
  },

  "Texas": {
    emoji: "⭐",
    image: "texas.jpg",
    description: "Texas market fielding guidance",
    details: [
      {
        title: "Pole Attachment",
        code: "New strand can attach to GVEC poles; avoid Taylor Telecom poles",
        icon: "🔗",
        description: "New strand is allowed on GVEC poles but not on Taylor Telecom poles where buried is preferred."
      },
      {
        title: "Pole Tag",
        code: "Pole tag required for AEP SWEPCO contacts",
        icon: "🏷️",
        description: "Provide pole tag information for any new cable attachment on AEP SWEPCO poles."
      },
      {
        title: "Utility Data",
        code: "Capture water, sewer, storm, telecom, and gas structures",
        icon: "🧰",
        description: "Map above-ground utilities and their tie-ins from BOC."
      },
      {
        title: "Crossing Data",
        code: "Capture culverts, MHs, and pipe size details",
        icon: "🌊",
        description: "Include culvert pipe size and structure tie-ins."
      },
      {
        title: "Pole Ownership",
        code: "Identify pole ownership from field for all poles",
        icon: "🏗️",
        description: "Pole ownership should be verified and documented in the field."
      }
    ]
  },

  "NTX": {
    emoji: "🗺️",
    image: "ntx.jpg",
    description: "North Texas fielding guidance",
    details: [
      {
        title: "Address Verification",
        code: "Verify all not-sure addresses in the field",
        icon: "🏠",
        description: "Every uncertain address should be verified for unit count and type."
      },
      {
        title: "Path Preference",
        code: "Aerial preferred; buried follows copper if rear UE is present",
        icon: "🛣️",
        description: "Check the SOW for ATT path preference and follow the approved placement."
      },
      {
        title: "Typicals",
        code: "Provide street typical and F1 typical for buried streets",
        icon: "🧾",
        description: "Buried sections need street typical and F1 typical details."
      },
      {
        title: "Pole Data",
        code: "Upload pole data, PDC sheets, and OCALC details",
        icon: "📦",
        description: "Pole field data, PDC sheets, and OCalc records should be attached."
      },
      {
        title: "Structure Verification",
        code: "Capture utilities and ATT structures MH/HH",
        icon: "📸",
        description: "Fielding should capture all utilities and AT&T structures."
      }
    ]
  },

  "Oklahoma": {
    emoji: "🧭",
    image: "oklahoma.jpg",
    description: "Oklahoma market fielding guidance",
    details: [
      {
        title: "Address Verification",
        code: "Verify all not-sure addresses in the field",
        icon: "🏠",
        description: "Confirm address type and unit count before design."
      },
      {
        title: "Path Preference",
        code: "Aerial overlash preferred; no new strand",
        icon: "🛣️",
        description: "Aerial overlash is preferred and new strand is not applicable."
      },
      {
        title: "Buried Rule",
        code: "Follow copper; use rear if UE present, otherwise front ROW",
        icon: "🧭",
        description: "Buried paths should follow the copper route when possible."
      },
      {
        title: "Typicals",
        code: "Provide street typical and F1 typical for buried sections",
        icon: "🧾",
        description: "Buried sections need street and F1 typical information."
      },
      {
        title: "Structure Verification",
        code: "Capture utilities and AT&T structures MH/HH",
        icon: "📸",
        description: "All utilities and ATT structures should be captured in the field data."
      }
    ]
  },

  "Tulsa": {
    emoji: "🛣️",
    image: "tulsa.jpg",
    description: "Tulsa market fielding guidance",
    details: [
      {
        title: "Address Verification",
        code: "Verify all not-sure addresses in the field",
        icon: "🏠",
        description: "Verify address details before planning."
      },
      {
        title: "Path Preference",
        code: "Aerial preferred with new strand applicable",
        icon: "🛣️",
        description: "Aerial is preferred and new strand is applicable for self-support attachments."
      },
      {
        title: "Buried Rule",
        code: "Follow copper and shift to front ROW if rear UE is absent",
        icon: "🧭",
        description: "Buried segments should follow copper and shift to front ROW if rear UE is not available."
      },
      {
        title: "Pole Data",
        code: "Upload pole data, PDC sheets, and OCalc details",
        icon: "📦",
        description: "Pole data and OCalc information should be attached for all relevant poles."
      },
      {
        title: "Structure Verification",
        code: "Capture utilities and ATT structures MH/HH",
        icon: "📸",
        description: "Fielding should capture utilities, MH, and HH details."
      }
    ]
  },

  "Lubbock": {
    emoji: "🌾",
    image: "lubbock.jpg",
    description: "Lubbock market fielding guidance",
    details: [
      {
        title: "Path Preference",
        code: "Aerial overlash preferred; no new strand on LPL poles",
        icon: "🛣️",
        description: "Aerial overlash is preferred, but LPL poles cannot be attached to."
      },
      {
        title: "Buried Rule",
        code: "Follow copper and consider alleys where available",
        icon: "🧭",
        description: "Most Lubbock jobs have alleys that can provide access to utilities."
      },
      {
        title: "Typicals",
        code: "Provide street typical and F1 typical for buried sections",
        icon: "🧾",
        description: "Buried sections should include appropriate street and F1 typicals."
      },
      {
        title: "Pole Data",
        code: "Upload pole data, PDC sheets, and OCalc details",
        icon: "📦",
        description: "Pole data and OCalc records should be uploaded for each pole."
      },
      {
        title: "Structure Verification",
        code: "Capture utilities and ATT structures MH/HH",
        icon: "📸",
        description: "Fielding should document utilities and ATT structures."
      }
    ]
  },

  "Amarillo": {
    emoji: "🌵",
    image: "amarillo.jpg",
    description: "Amarillo market fielding guidance",
    details: [
      {
        title: "Address Verification",
        code: "Verify address type and unit count in the field",
        icon: "🏠",
        description: "All uncertain addresses should be confirmed in the field."
      },
      {
        title: "Path Preference",
        code: "Placement priority: aerial, buried trench, buried bore",
        icon: "🧭",
        description: "Use aerial first, then buried trench, then buried bore if needed."
      },
      {
        title: "Permit Rule",
        code: "Need permit for EXCL poles and new strand",
        icon: "🪪",
        description: "Any EXCL pole attachment or new strand requires permit approval."
      },
      {
        title: "Pole Ownership",
        code: "Field team must collect pole owner from the field",
        icon: "🏗️",
        description: "Pole ownership should be collected from the field team for all poles."
      },
      {
        title: "Structure Verification",
        code: "Capture utilities and ATT structures MH/HH",
        icon: "📸",
        description: "Utilities and ATT structures should be documented with images and details."
      }
    ]
  },

  "Fresno": {
    emoji: "🍊",
    image: "fresno.jpg",
    description: "Fresno market fielding guidance",
    details: [
      {
        title: "Path Preference",
        code: "Aerial preferred; buried if conduits are absent",
        icon: "🛣️",
        description: "Aerial is preferred; if no conduits are present, propose a front placed buried route."
      },
      {
        title: "Buried Rule",
        code: "Check DWIDs in PEDs and propose lot-to-lot when needed",
        icon: "📦",
        description: "Provide DWID details in pedestals and propose lot-to-lot buried placements where applicable."
      },
      {
        title: "Street Typical",
        code: "Provide street typicals for all buried sections",
        icon: "🧾",
        description: "Document street typical details for every buried section."
      },
      {
        title: "Structure Verification",
        code: "Capture MH, HH, PED, and DWID details with images",
        icon: "📸",
        description: "Capture images of structures and provide DWID counts."
      },
      {
        title: "PFP / SAI",
        code: "Provide dimensions for PFP and SAI",
        icon: "📐",
        description: "Document length, width, and height for PFP and SAI."
      }
    ]
  },

  "Nevada": {
    emoji: "🧂",
    image: "nevada.jpg",
    description: "Nevada market fielding guidance",
    details: [
      {
        title: "Path Preference",
        code: "Aerial preferred; one side of street only",
        icon: "🛣️",
        description: "Aerial is preferred and parallel placement on both sides is not allowed."
      },
      {
        title: "Buried Rule",
        code: "Street typicals required for buried sections",
        icon: "🧾",
        description: "Provide street typical information for all buried placement sections."
      },
      {
        title: "Pole Data",
        code: "Upload pole data, PDC sheets, and OCalc details",
        icon: "📦",
        description: "Pole data and OCalc records should be attached."
      },
      {
        title: "Structure Verification",
        code: "Capture MH, HH, PED, and DWID details with images",
        icon: "📸",
        description: "Fielding should collect images of structures and note the number of DWIDs present."
      },
      {
        title: "PFP / SAI",
        code: "Provide dimensions for PFP and SAI",
        icon: "📐",
        description: "Document length, width, and height for PFP and SAI."
      }
    ]
  },

  "West Bay": {
    emoji: "🌊",
    image: "west-bay.jpg",
    description: "West Bay market fielding guidance",
    details: [
      {
        title: "Path Preference",
        code: "Aerial preferred; do not overlash self-support or lead cable",
        icon: "🛣️",
        description: "Aerial is preferred, but overlash on self-support or lead cable is not allowed."
      },
      {
        title: "Buried Rule",
        code: "Place in front if rear is not preferred and provide street typicals",
        icon: "🧭",
        description: "If rear burial is not preferred, propose front placement and document street typicals."
      },
      {
        title: "Pole Data",
        code: "Upload pole data, PDC sheets, and OCalc details",
        icon: "📦",
        description: "Pole data and OCalc records should be attached for the route."
      },
      {
        title: "Structure Verification",
        code: "Capture MH, HH, PED, and DWID details with images",
        icon: "📸",
        description: "Provide images and counts for MHs, HHs, PEDs, and DWIDs."
      },
      {
        title: "PFP / SAI",
        code: "Provide dimensions for PFP and SAI",
        icon: "📐",
        description: "Document length, width, and height for PFP and SAI."
      }
    ]
  },

  "Tennessee/Kentucky": {
    emoji: "🧭",
    image: "tennessee-kentucky.jpg",
    description: "Tennessee and Kentucky market fielding guidance",
    details: [
      {
        title: "Preferred Placement",
        code: "Front placement preferred to avoid rear obstacles",
        icon: "🛣️",
        description: "Front placement is preferred whenever it can reasonably avoid obstacles."
      },
      {
        title: "Aerial Rule",
        code: "Front and rear aerial overlash and new strand allowed except NES pole lines",
        icon: "🪢",
        description: "Front and rear aerial overlash and new strand are allowed except on NES pole lines where restrictions apply."
      },
      {
        title: "Buried Rule",
        code: "Front buried within easement or ROW; rear buried only with utility easements",
        icon: "🧭",
        description: "Buried placement should follow front easement or ROW where possible."
      },
      {
        title: "HOA / Private Street",
        code: "Notify ATT and capture field data if accessible",
        icon: "🏘️",
        description: "HOA and private street paths require ATT notification and fielding when accessible."
      },
      {
        title: "Field Notes",
        code: "Provide EVQI details and stack PFP and anchors",
        icon: "📸",
        description: "Provide EVQI details for drop feeds and approximate staking for PFP and anchors."
      }
    ]
  }
};

function inferType(detail) {
  if (detail.type) {
    return detail.type;
  }

  const text = `${detail.title || ''} ${detail.code || ''} ${detail.description || ''}`.toLowerCase();

  if (text.includes('anchor')) {
    return 'anchor';
  }

  if (text.includes('down guy') || text.includes('downguy')) {
    return 'downguy';
  }

  if (text.includes('guy size')) {
    return 'sizing';
  }

  return 'guideline';
}

function enrichMarketData(market) {
  const details = (market.details || []).map((detail) => ({
    ...detail,
    type: inferType(detail)
  }));

  return {
    ...market,
    details
  };
}

export const importedMarketData = Object.fromEntries(
  Object.entries(rawImportedMarketData).map(([marketName, market]) => [marketName, enrichMarketData(market)])
);
