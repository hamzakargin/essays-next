export const essays = [
  {
    slug: 'on-craft',
    title: 'On craft',
    topic: 'practice',
    year: 2025,
    lede: 'Good work is mostly small decisions made with care.',
    sections: [
      {
        heading: 'Finish the edges',
        text: 'The middle of a project gets the attention. The edges, such as empty states and errors, decide how it feels.',
      },
      {
        heading: 'Leave less behind',
        text: 'Removing a feature is also design. What remains becomes easier to see.',
      },
    ],
  },
  {
    slug: 'tools-shape-thought',
    title: 'Tools shape thought',
    topic: 'tools',
    year: 2025,
    lede: 'The tool in your hand suggests the shape of the answer.',
    sections: [
      {
        heading: 'Defaults win',
        text: 'Most settings are never changed, so a default is a decision made for everyone.',
      },
      {
        heading: 'Change tools slowly',
        text: 'A familiar tool with known limits often beats a new one with unknown limits.',
      },
    ],
  },
  {
    slug: 'notes-to-self',
    title: 'Notes to self',
    topic: 'practice',
    year: 2024,
    lede: 'Writing for one reader is still writing.',
    sections: [
      {
        heading: 'Keep the context',
        text: 'Write down why, not only what. The what is usually still in the code.',
      },
    ],
  },
];

export const topics = [...new Set(essays.map((essay) => essay.topic))];
