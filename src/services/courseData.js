/**
 * Temporary static course data for detail pages.
 * Replace with API calls when backend is ready.
 */

const IMG = '/img'

const defaultCourse = {
  id: 'default',
  note: 'Featured Course',
  title: 'HTNL5 & CSS For Begginers',
  authorPic: `${IMG}/authors/2.jpg`,
  teacherLabel: 'Teacher',
  teacherName: 'William Parker, ',
  teacherRole: 'Developer',
  category: 'Development',
  studentsLabel: '120 Registered Students',
  reviewsCount: 2,
  ratingFull: 4,
  price: '$15',
  previewImage: `${IMG}/courses/single.jpg`,
  description: `Lorem ipsum dolor sit amet, consectetur. Phasellus sollicitudin et nunc eu efficitur. Sed ligula nulla, molestie quis ligula in, eleifend rhoncus ipsum. Donec ultrices, sem vel efficitur molestie, massa nisl posuere ipsum, ut vulputate mauris ligula a metus. Aenean vel congue diam, sed bibendum ipsum. Nunc vulputate aliquet tristique. Integer et pellentesque urna. Lorem ipsum dolor sit amet, consectetur. Phasellus sollicitudin et nunc eu efficitur. Sed ligula nulla, molestie quis ligula in, eleifend rhoncus ipsum. `,
  certification: `Phasellus sollicitudin et nunc eu efficitur. Sed ligula nulla, molestie quis ligula in, eleifend rhoncus ipsum. Donec ultrices, sem vel efficitur molestie, massa nisl posuere ipsum, ut vulputate mauris ligula a metus. Aenean vel congue diam, sed bibendum ipsum. Nunc vulputate aliquet tristique. Integer et pellentesque urna. Lorem ipsum dolor sit amet, consectetur. Phasellus sollicitudin et nunc eu efficitur. Sed ligula nulla, molestie quis ligula in, eleifend rhoncus ipsum. Donec ultrices, sem vel efficitur molestie, massa nisl posuere ipsum.`,
  instructorBio: `Sed ligula nulla, molestie quis ligula in, eleifend rhoncus ipsum. Donec ultrices, sem vel efficitur molestie, massa nisl posuere ipsum, ut vulputate mauris ligula a metus. Aenean vel congue diam, sed bibendum ipsum. Nunc vulputate aliquet tristique. Integer et pellentesque urna. Lorem ipsum dolor sit amet, consectetur. Phasellus sollicitudin et nunc eu efficitur. Sed ligula nulla, molestie quis ligula in, eleifend rhoncus ipsum. Donec ultrices, sem vel efficitur molestie, massa nisl posuere ipsum, ut vulputate mauris ligula a metus. `,
  relatedCourses: [
    {
      id: 1,
      thumb: `${IMG}/courses/1.jpg`,
      price: '$15',
      title: 'Art & Crafts',
      text: 'Lorem ipsum dolor sit amet, consectetur',
      students: '120 Students',
      authorPic: `${IMG}/authors/1.jpg`,
      authorName: 'William Parker, ',
      authorRole: 'Developer',
    },
    {
      id: 2,
      thumb: `${IMG}/courses/2.jpg`,
      price: '$15',
      title: 'IT Development',
      text: 'Lorem ipsum dolor sit amet, consectetur',
      students: '120 Students',
      authorPic: `${IMG}/authors/2.jpg`,
      authorName: 'William Parker, ',
      authorRole: 'Developer',
    },
    {
      id: 3,
      thumb: `${IMG}/courses/3.jpg`,
      price: '$15',
      title: 'Graphic Design',
      text: 'Lorem ipsum dolor sit amet, consectetur',
      students: '120 Students',
      authorPic: `${IMG}/authors/3.jpg`,
      authorName: 'William Parker, ',
      authorRole: 'Developer',
    },
    {
      id: 4,
      thumb: `${IMG}/courses/4.jpg`,
      price: '$15',
      title: 'IT Development',
      text: 'Lorem ipsum dolor sit amet, consectetur',
      students: '120 Students',
      authorPic: `${IMG}/authors/4.jpg`,
      authorName: 'William Parker, ',
      authorRole: 'Developer',
    },
    {
      id: 5,
      thumb: `${IMG}/courses/5.jpg`,
      price: '$15',
      title: 'IT Development',
      text: 'Lorem ipsum dolor sit amet, consectetur',
      students: '120 Students',
      authorPic: `${IMG}/authors/5.jpg`,
      authorName: 'William Parker, ',
      authorRole: 'Developer',
    },
  ],
  sidebarCategories: [
    { label: 'Development', to: '/courses' },
    { label: 'Design', to: '/courses' },
    { label: 'Finance', to: '/courses' },
    { label: 'Photography', to: '/courses' },
  ],
}

/** @type {Record<string, typeof defaultCourse>} */
const coursesById = {
  default: defaultCourse,
  '1': {
    ...defaultCourse,
    id: '1',
    title: 'HTNL5 & CSS For Begginers',
  },
  '2': {
    ...defaultCourse,
    id: '2',
    title: 'IT Development',
    authorPic: `${IMG}/authors/2.jpg`,
  },
  '3': {
    ...defaultCourse,
    id: '3',
    title: 'Graphic Design',
  },
  '4': {
    ...defaultCourse,
    id: '4',
    title: 'IT Development',
  },
  '5': {
    ...defaultCourse,
    id: '5',
    title: 'IT Development',
  },
  '6': {
    ...defaultCourse,
    id: '6',
    title: 'Socia Media',
  },
  '7': {
    ...defaultCourse,
    id: '7',
    title: 'IT Development',
  },
  '8': {
    ...defaultCourse,
    id: '8',
    title: 'HTML 5',
  },
  '9': {
    ...defaultCourse,
    id: '9',
    title: 'HTNL5 & CSS For Begginers',
    previewImage: `${IMG}/courses/f-1.jpg`,
  },
  '10': {
    ...defaultCourse,
    id: '10',
    title: 'HTNL5 & CSS For Begginers',
    previewImage: `${IMG}/courses/f-2.jpg`,
  },
}

export function getCourseById(id) {
  const key = String(id)
  return coursesById[key] ?? defaultCourse
}
