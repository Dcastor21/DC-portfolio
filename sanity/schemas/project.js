// Blocks publishing while any placeholder text from seed/projects.json remains.
const noPlaceholder = (value) =>
  [value].flat().some((text) => typeof text === 'string' && /^\s*TODO\b/i.test(text))
    ? 'Replace the TODO placeholder text before publishing'
    : true

export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      description: 'Title of the project',
      type: 'string',
      validation: (Rule) => Rule.required().custom(noPlaceholder),
    },
    {
      name: 'status',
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
      // NEW — e.g. "Developer". Shown next to the title on the resume.
      name: 'role',
      title: 'Your role',
      description: "e.g. 'Developer', 'Lead Engineer'. Optional.",
      type: 'string',
    },
    {
      name: 'image',
      title: 'Image',
      description: 'Used on the portfolio project card. Not shown on the resume.',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'summary',
      title: 'Summary',
      description: 'Single-paragraph summary for the portfolio card.',
      type: 'text',
      validation: (Rule) => Rule.custom(noPlaceholder),
    },
    {
      // NEW — the resume shows bullets, not a paragraph.
      name: 'points',
      title: 'Points',
      description: 'Bullet points for the resume "Projects & Outside Experience" section.',
      type: 'array',
      of: [{type: 'string'}],
      validation: (Rule) => Rule.custom(noPlaceholder),
    },
    {
      // NEW
      name: 'dateStarted',
      title: 'Date started',
      type: 'date',
    },
    {
      // NEW
      name: 'dateEnded',
      title: 'Date ended',
      description: 'Leave blank if isOngoing is checked.',
      type: 'date',
    },
    {
      // NEW
      name: 'isOngoing',
      title: 'Ongoing',
      description: "Shows 'Present' instead of an end date.",
      type: 'boolean',
      initialValue: false,
    },
    {
      // NEW — dates alone don't reliably reproduce the resume's intended order.
      name: 'order',
      title: 'Display order',
      description: 'Lower numbers show first on the portfolio and resume.',
      type: 'number',
      initialValue: 0,
    },
    {
      name: 'technologies',
      title: 'Technologies',
      type: 'array',
      of: [{type: 'reference', to: {type: 'skill'}}],
    },
    {
      name: 'linkToBuild',
      title: 'LinkToBuild',
      type: 'url',
    },
    {
      name: 'linkToRepo',
      title: 'Link to source code',
      description: 'Optional. Shown as "View code" on the portfolio project card.',
      type: 'url',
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
