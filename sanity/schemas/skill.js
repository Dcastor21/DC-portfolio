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
      title: 'Logo name',
      description: 'A name from devicons.io, e.g. react or postgresql. Used before the uploaded logo.',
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
      hidden: true, // Progress bars aren't part of the current design.
      title: 'Progress',
      type: 'number',
      description: 'Progress of skill from 0 to 100%. Used only by the portfolio progress bars.',
      validation: (Rule) => Rule.min(0).max(100),
    },
    {
      name: 'image',
      title: 'Logo',
      description: 'Shown in the moving row on the homepage. A transparent SVG or PNG works best.',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
  ],
}
