// Matches lib/projects.ts in the website.
const SCENES = ['dawn', 'morning', 'evening', 'sunrise', 'night']

// Blocks publishing while any placeholder text from seed/projects.json remains.
const noPlaceholder = (value) =>
  [value].flat().some((text) => typeof text === 'string' && /^\s*TODO\b/i.test(text))
    ? 'Replace the TODO placeholder text before publishing'
    : true

export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  groups: [
    {name: 'homepage', title: 'Homepage', default: true},
    {name: 'casestudy', title: 'Case study'},
    {name: 'replay', title: 'Answer replay'},
    {name: 'resume', title: 'Résumé'},
  ],
  fields: [
    {
      name: 'title',
      group: ['homepage', 'resume'],
      title: 'Title',
      description: 'Title of the project',
      type: 'string',
      validation: (Rule) => Rule.required().custom(noPlaceholder),
    },
    {
      name: 'headline',
      title: 'Result headline',
      description:
        "What it achieved, in one line, e.g. 'Policy questions answered, with citations, in under 4 seconds'. Only claim what you can back up.",
      type: 'string',
      validation: (Rule) => [
        Rule.custom(noPlaceholder),
        Rule.max(80).warning('Over 80 characters gets hard to scan at this size'),
      ],
      group: 'homepage',
    },
    {
      name: 'status',
      group: ['homepage', 'resume'],
      title: 'Status',
      description:
        'In-progress projects get a tag on the portfolio and stay off the resume until marked complete.',
      type: 'string',
      options: {
        list: [
          {title: 'Complete', value: 'complete'},
          {title: 'In progress', value: 'in-progress'},
        ],
        layout: 'radio',
      },
      initialValue: 'complete',
    },
    {
      // e.g. "Developer". Shown next to the title on the resume.
      name: 'role',
      group: ['casestudy', 'resume'],
      title: 'Your role',
      description: "e.g. 'Developer', 'Lead Engineer'. Optional.",
      type: 'string',
    },
    {
      name: 'image',
      group: 'homepage',
      title: 'Proof image',
      description: 'The proof for this project: a screenshot, eval chart, or before and after.',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'imageAlt',
      title: 'Describe the image',
      description: 'For people who can’t see it. Say what it shows, including any key numbers.',
      type: 'string',
      hidden: ({document}) => !document?.image,
      group: 'homepage',
    },
    {
      name: 'video',
      title: 'Proof video',
      description: 'Optional short MP4. Shown instead of the image, which becomes its cover.',
      type: 'file',
      options: {accept: 'video/mp4'},
      group: 'homepage',
    },
    {
      name: 'scene',
      title: 'Scene',
      description: 'The skyline behind the proof. Empty picks one by position.',
      type: 'string',
      options: {
        list: SCENES.map((value) => ({title: value[0].toUpperCase() + value.slice(1), value})),
        layout: 'radio',
        direction: 'horizontal',
      },
      group: 'homepage',
    },
    {
      name: 'results',
      title: 'Measured results',
      description: 'Up to three, such as scores from your own eval.',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'result',
          fields: [
            {
              name: 'value',
              title: 'Result',
              description: "e.g. '18 of 20' or '3.2 s'",
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'label',
              title: 'What it measures',
              description: "e.g. 'found the right passage'",
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'note',
              title: 'How you measured it',
              description: "e.g. 'on 20 questions I wrote, December 2026'",
              type: 'string',
            },
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        },
      ],
      validation: (Rule) => Rule.max(3),
      group: 'homepage',
    },
    {
      name: 'summary',
      group: ['homepage', 'resume'],
      title: 'Summary',
      description: 'One or two sentences: who it helps and what it does.',
      type: 'text',
      validation: (Rule) => Rule.custom(noPlaceholder),
    },
    {
      // the resume shows bullets, not a paragraph.
      name: 'points',
      group: 'resume',
      title: 'Points',
      description: 'Bullet points for the resume "Projects & Outside Experience" section.',
      type: 'array',
      of: [{type: 'string'}],
      validation: (Rule) => Rule.custom(noPlaceholder),
    },
    {
      name: 'dateStarted',
      group: ['casestudy', 'resume'],
      title: 'Date started',
      type: 'date',
    },
    {
      name: 'dateEnded',
      group: ['casestudy', 'resume'],
      title: 'Date ended',
      description: 'Leave blank if isOngoing is checked.',
      type: 'date',
    },
    {
      name: 'isOngoing',
      group: ['casestudy', 'resume'],
      title: 'Ongoing',
      description: "Shows 'Present' instead of an end date.",
      type: 'boolean',
      initialValue: false,
    },
    {
      // dates alone don't reliably reproduce the resume's intended order.
      name: 'order',
      group: 'homepage',
      title: 'Display order',
      description: 'Lowest leads the homepage with the big section.',
      type: 'number',
      initialValue: 0,
    },
    {
      name: 'technologies',
      group: ['homepage', 'resume'],
      title: 'Technologies',
      type: 'array',
      of: [{type: 'reference', to: {type: 'skill'}}],
    },
    {
      name: 'linkToBuild',
      group: 'homepage',
      title: 'Link to live app',
      type: 'url',
    },
    {
      name: 'linkToRepo',
      group: 'homepage',
      title: 'Link to source code',
      description: 'Adds the "View the code" button. Only link a public repo.',
      type: 'url',
      validation: (Rule) =>
        Rule.custom((url, {document}) =>
          url || document?.status === 'in-progress'
            ? true
            : 'Without this, the project has no "View the code" button'
        ).warning(),
    },
    {
      name: 'slug',
      title: 'Case study address',
      description: 'The end of its web address: dcastor.dev/projects/… Press Generate.',
      type: 'slug',
      options: {source: 'title', maxLength: 60},
      validation: (Rule) =>
        Rule.custom((slug, {document}) =>
          document?.caseStudy?.length && !slug?.current
            ? 'Press Generate, or the case study has no page'
            : true
        ),
      group: 'casestudy',
    },
    {
      name: 'team',
      title: 'Team',
      description: "Who else worked on it, e.g. 'Solo' or 'Two engineers and a designer'.",
      type: 'string',
      group: 'casestudy',
    },
    {
      name: 'caseStudy',
      title: 'Case study sections',
      description:
        'The page and its link appear once this has a section. A good order: The problem, How it works, The hard decision, How I tested it, What failed, What’s next.',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'section',
          fields: [
            {
              name: 'heading',
              title: 'Heading',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'body',
              title: 'Text',
              description: 'Leave a blank line between paragraphs.',
              type: 'text',
              rows: 8,
            },
            {name: 'image', title: 'Image', type: 'image'},
            {
              name: 'imageAlt',
              title: 'Describe the image',
              type: 'string',
              hidden: ({parent}) => !parent?.image,
            },
          ],
          preview: {select: {title: 'heading', subtitle: 'body', media: 'image'}},
        },
      ],
      group: 'casestudy',
    },
    {
      name: 'replay',
      title: 'Answer replay',
      description:
        'One real question, step by step. Hidden on the site until it has a question and two finished steps. Takes the place of the image on your lead project.',
      type: 'object',
      group: 'replay',
      fields: [
        {name: 'question', title: 'Question', description: 'Exactly as you asked it.', type: 'string'},
        {name: 'recordedOn', title: 'Date recorded', type: 'date'},
        {
          name: 'steps',
          title: 'Steps',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'step',
              fields: [
                {
                  name: 'name',
                  title: 'Step',
                  description: "e.g. 'Find the passages'",
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                },
                {name: 'time', title: 'Time', description: "e.g. '0.4 s'", type: 'string'},
                {
                  name: 'detail',
                  title: 'What happens',
                  type: 'text',
                  rows: 3,
                  validation: (Rule) => Rule.required(),
                },
                {
                  name: 'evidence',
                  title: 'Evidence',
                  description: 'The real output, e.g. the passages found or the answer given.',
                  type: 'text',
                  rows: 4,
                },
              ],
              preview: {select: {title: 'name', subtitle: 'time'}},
            },
          ],
          validation: (Rule) => Rule.max(5),
        },
        {name: 'totalTime', title: 'Total time', description: "e.g. '3.4 seconds'", type: 'string'},
      ],
    },
  ],
  orderings: [
    {title: 'Display order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', status: 'status', media: 'image'},
    prepare: ({title, status, media}) => ({
      title,
      subtitle: status === 'in-progress' ? 'In progress' : 'Complete',
      media,
    }),
  },
}
