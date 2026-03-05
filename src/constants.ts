import { Project, Review } from './types';

export const projects: Project[] = [
  {
    id: 1,
    title: "The Surrey Outdoor Kitchen",
    description: "A complete outdoor living space with alfresco dining area, built-in BBQ and stunning evening lighting.",
    before: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/Before_Image_wwyny0",
    after: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/After_Image_w0gedw"
  },
  {
    id: 2,
    title: "Godalming Family Garden",
    description: "A child-friendly garden makeover with sunken trampoline, play area and a stylish parents' retreat.",
    before: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/Before_Image_wwyny0",
    after: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/After_Image_w0gedw"
  },
];

export const reviews: Review[] = [
  {
    id: 1,
    name: "Robert",
    location: "Ifold, Sussex",
    text: "The level of service was superb. Alex has a real 'can do' attitude. The entire team were polite, considerate and nothing was too much trouble. I highly recommend AJT.",
    rating: 5
  },
  {
    id: 2,
    name: "Tim & Sue",
    location: "Surrey",
    text: "Alex has a good eye for what will and will not work. The team are friendly, conscientious, hard working and enthusiastic. I felt quite sad when I had to say goodbye!",
    rating: 5
  },
  {
    id: 3,
    name: "Jackie",
    location: "Godalming, Surrey",
    text: "Friendly, reliable and professional service. Alex was always willing to discuss progress and make helpful suggestions. I would recommend AJT without hesitation.",
    rating: 5
  },
];
