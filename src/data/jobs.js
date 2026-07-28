const sharedRoleDetails = {
  status: 'Future Opportunity',
  location: 'New Delhi, India',
  workMode: 'To be discussed',
  employmentType: 'To be discussed',
}

export const jobs = [
  {
    id: 1,
    slug: 'unity-game-developer',
    title: 'Unity Game Developer',
    department: 'Engineering',
    description:
      'Build responsive mobile game systems, turn prototypes into dependable features, and help every interaction feel clear, fast, and satisfying.',
    responsibilities: [
      'Prototype and implement gameplay systems in Unity and C#.',
      'Collaborate with design and art to turn concepts into playable experiences.',
      'Profile and improve performance across supported mobile devices.',
      'Debug issues, maintain existing systems, and contribute to practical technical decisions.',
    ],
    requirements: [
      'Hands-on experience with Unity and C#, demonstrated through shipped work or a relevant portfolio.',
      'A solid understanding of mobile gameplay, input, physics, and performance fundamentals.',
      'Comfort with version control, debugging, and iterative development.',
      'Clear communication and a collaborative, player-focused approach.',
    ],
    ...sharedRoleDetails,
  },
  {
    id: 2,
    slug: 'game-designer',
    title: 'Game Designer',
    department: 'Game Design',
    description:
      'Shape approachable mechanics, progression, and levels that make simple ideas easy to understand and rewarding to revisit.',
    responsibilities: [
      'Develop game concepts, core loops, mechanics, and progression systems.',
      'Create clear design documentation and communicate intent across disciplines.',
      'Build, test, and refine levels using playtest feedback and game data.',
      'Balance challenge, pacing, rewards, and accessibility for mobile audiences.',
    ],
    requirements: [
      'A portfolio or case studies that show thoughtful systems, levels, or game concepts.',
      'Strong understanding of player motivation, feedback, pacing, and difficulty.',
      'Ability to prototype ideas and evaluate them with curiosity and objectivity.',
      'Concise written communication and confidence collaborating with developers and artists.',
    ],
    ...sharedRoleDetails,
  },
  {
    id: 3,
    slug: 'game-artist',
    title: '2D/3D Game Artist',
    department: 'Art',
    description:
      'Create warm, distinctive visual worlds and production-ready assets that give each Dizzoo Studios game its own personality.',
    responsibilities: [
      'Create game-ready 2D or 3D assets from early sketches through final implementation.',
      'Develop characters, environments, props, effects, and promotional artwork as needed.',
      'Work with design and engineering to meet style, readability, and performance goals.',
      'Organise source files and iterate quickly in response to playtests and reviews.',
    ],
    requirements: [
      'A portfolio showing strong shape language, colour, composition, or 3D craft.',
      'Working knowledge of an appropriate production toolkit for 2D or 3D game art.',
      'Understanding of mobile constraints, asset optimisation, and visual clarity.',
      'Openness to feedback and enthusiasm for exploring playful visual directions.',
    ],
    ...sharedRoleDetails,
  },
  {
    id: 4,
    slug: 'ui-ux-designer',
    title: 'UI/UX Designer',
    department: 'Product Design',
    description:
      'Design intuitive interfaces and polished interaction flows that keep players oriented, confident, and immersed in the game.',
    responsibilities: [
      'Map player journeys and translate them into clear mobile-first interfaces.',
      'Create wireframes, prototypes, visual systems, and production-ready UI specifications.',
      'Collaborate with game design, art, and engineering from concept through implementation.',
      'Review builds and improve usability, accessibility, hierarchy, and interaction feedback.',
    ],
    requirements: [
      'A portfolio that explains your process and demonstrates strong mobile UI/UX decisions.',
      'Proficiency with contemporary interface design and prototyping tools.',
      'A clear understanding of layout, typography, interaction states, and accessibility.',
      'Ability to balance a playful visual identity with practical product clarity.',
    ],
    ...sharedRoleDetails,
  },
  {
    id: 5,
    slug: 'qa-tester',
    title: 'QA Tester',
    department: 'Quality Assurance',
    description:
      'Explore every edge case, communicate issues precisely, and help the team deliver stable games that feel polished across devices.',
    responsibilities: [
      'Test gameplay, progression, UI, ads, purchases, and device-specific behaviour.',
      'Write clear bug reports with reliable steps, evidence, severity, and context.',
      'Build practical test plans and verify fixes across relevant configurations.',
      'Share player-focused observations that improve usability and overall game quality.',
    ],
    requirements: [
      'Strong attention to detail and a methodical approach to reproducing issues.',
      'Ability to communicate technical and gameplay problems clearly and constructively.',
      'Familiarity with mobile devices, operating systems, and common testing workflows.',
      'Curiosity, patience, and a genuine interest in how games work.',
    ],
    ...sharedRoleDetails,
  },
  {
    id: 6,
    slug: 'community-manager',
    title: 'Community Manager',
    department: 'Community',
    description:
      'Build thoughtful connections with players, translate feedback into useful insight, and help the studio communicate with warmth and clarity.',
    responsibilities: [
      'Support conversations across relevant community and social channels.',
      'Plan clear, consistent updates around games, events, and studio news.',
      'Collect, organise, and share player feedback with the development team.',
      'Help create community guidelines, reporting rhythms, and a welcoming tone of voice.',
    ],
    requirements: [
      'Excellent written communication and good judgement in public conversations.',
      'Experience supporting an online community, product, or creative audience.',
      'Ability to identify patterns in feedback and present them constructively.',
      'Empathy, organisation, and an authentic interest in games and players.',
    ],
    ...sharedRoleDetails,
  },
]

export const jobTitles = jobs.map(({ title }) => title)
