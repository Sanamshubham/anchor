export const f3GuidelineData = {
  title: 'F3 Guideline',
  description: 'EVQI / F3 guidance for field and IQ/QGIS notes.',
  sections: [
    {
      title: 'EVQI / F3 Notes',
      items: [
        {
          icon: '📌',
          heading: 'Apply for all markets except West',
          code: 'For West, use the EVQI list / Excel sheet.'
        },
        {
          icon: '🧾',
          heading: 'Where to record',
          code: 'Use “EVQI Details” in IQ misc notes and field notes in QGIS. Attach pictures in TI.'
        },
        {
          icon: '🔄',
          heading: 'Drop Path Status',
          code: [
            ' No existing drop path found,',
            'ATT existing drop path,',
            'Power drop path, or other communication drop path.'
          ]
        },
        {
          icon: '🛣️',
          heading: 'Drop Path Type',
          code: 'Buried, Aerial, or Existing Conduit. Verify constructability and obstacles.'
        },
        {
          icon: '📏',
          heading: 'Existing Drop Length',
          code: 'Provide estimated drop length and pictures only if ATT existing conduit is available.'
        },
        {
          icon: '🚪',
          heading: 'Building Access Point',
          code: 'Front, Rear, or Side access.'
        },
        {
          icon: '📸',
          heading: 'Pictures Required',
          code: 'Provide pictures of existing ATT drop-fed cases.'
        },
        {
          icon: '🔍',
          heading: 'Existing FDF Verification',
          code: 'For multi-address MTU buildings, verify whether the FDF serves all addresses or only one.'
        },
        {
          icon: '📌',
          heading: 'EXAMPLE "EVQI NOTES"',
          code: [
            'DROP PATH TYPE - STATUS (THIS BU IS GETTING SERVED FROM POLE 1266406 THROUGH POWER DROP CABLE)',
            'EXISTING DROP PATH TYPE - (AERIAL DROP FED FROM POLE)',
            'EXISTING DROP LENGTH - 70 FT',
            'BUILDING ACCESS POINT - SIDE'
          ]
        }
      ]
    }
  ]
};
