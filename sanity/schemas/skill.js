export default {
  name: 'skill',
  title: 'Skill',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      description: 'Title of skill',
      type: 'string',
    },
    {
      name: 'devicon',
      hidden: true, // Icons and progress bars aren't part of the current design.
      title: 'Devicon slug',
      description: 'Optional devicons.io slug used for the portfolio icon, e.g. react or nextjs.',
      type: 'string',
    },
    {
      name: 'category',
      title: 'Category',
      description: 'Groups skills on the homepage and resume. Skills without one go under "Other".',
      type: 'string',
      options: {
        list: [
          {title: 'Languages', value: 'Languages'},
          {title: 'AI/ML', value: 'AI/ML'},
          {title: 'Cloud & DevOps', value: 'Cloud & DevOps'},
          {title: 'Databases', value: 'Databases'},
          {title: 'Frontend', value: 'Frontend'},
          {title: 'Backend', value: 'Backend'},
        ],
      },
    },
    {
      name: 'progress',
      hidden: true, // Icons and progress bars aren't part of the current design.
      title: 'Progress',
      type: 'number',
      description: 'Progress of skill from 0 to 100%. Used only by the portfolio progress bars.',
      validation: (Rule) => Rule.min(0).max(100),
    },
    {
      name: 'image',
      hidden: true, // Icons and progress bars aren't part of the current design.
      title: 'Image',
      description: 'Used only by the portfolio progress bars.',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
  ],
}
