export default {
  name: 'pageInfo',
  title: 'Page info',
  type: 'document',
  groups: [
    {name: 'homepage', title: 'Homepage', default: true},
    {name: 'resume', title: 'Résumé'},
  ],
  fields: [
    {
      name: 'headlineStart',
      title: 'Headline start',
      description: 'The part that never changes. Empty shows "I build AI that".',
      type: 'string',
      group: 'homepage',
    },
    {
      name: 'headlinePhrases',
      title: 'Headline endings',
      description:
        'Typed one after another, ending back on the first, so put your strongest first. Three works best. Empty shows the built-in set.',
      type: 'array',
      of: [
        {
          type: 'string',
          validation: (Rule) =>
            Rule.max(20).warning('Over 20 characters may wrap onto another line on phones'),
        },
      ],
      validation: (Rule) => [
        Rule.unique(),
        Rule.max(4).warning('With more than four, visitors will scroll past before it finishes'),
      ],
      group: 'homepage',
    },
    {
      name: 'intro',
      title: 'Intro',
      description: 'One or two sentences under the headline.',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.max(200).warning('Keep this under 200 characters so it scans fast'),
      group: 'homepage',
    },
    {
      name: 'closingLine',
      title: 'Closing line',
      description: 'Above your email at the bottom. Empty shows "Hiring an AI engineer?".',
      type: 'string',
      group: 'homepage',
    },
    {
      name: 'name',
      group: 'resume',
      title: 'Name',
      type: 'string',
    },
    {
      name: 'role',
      group: 'resume',
      title: 'Role',
      type: 'string',
    },
    {
      name: 'heroImage',
      hidden: true, // Replaced by profilePic in the current design.
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'backgroundInformation',
      group: 'resume',
      title: 'Professional summary',
      type: 'text',
    },
    {
      name: 'summaryHighlights',
      group: 'resume',
      title: 'Summary highlights',
      description: 'Bullet points shown under the professional summary paragraph on the resume.',
      type: 'array',
      of: [{type: 'string'}],
    },
    {
      name: 'profilePic',
      description: 'Shown beside Experience on the homepage. Portrait photos work best.',
      group: 'homepage',
      title: 'Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'phoneNumber',
      hidden: true, // Not shown anywhere.
      title: 'PhoneNumber',
      type: 'string',
    },
    {
      name: 'email',
      group: 'resume',
      title: 'Email',
      type: 'string',
    },
    {
      name: 'address',
      hidden: true, // Not shown anywhere.
      title: 'Address',
      type: 'string',
    },
    {
      name: 'socials',
      group: ['homepage', 'resume'],
      title: 'Socials',
      description:
        "Also drives the resume's contact line. Add a 'Website' entry pointing at dcastor.dev to show it there.",
      type: 'array',
      of: [{type: 'reference', to: {type: 'social'}}],
    },
  ],
}
