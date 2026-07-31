import React from 'react';
import { Hero } from '../components/Hero';
import { CategoryCards } from '../components/CategoryCards';
import { FeaturedCollections } from '../components/FeaturedCollections';
import { Lookbook } from '../components/Lookbook';
import { Testimonials } from '../components/Testimonials';
import { Newsletter } from '../components/Newsletter';

export const Home = () => {
  return (
    <div className="space-y-0">
      <Hero />
      <CategoryCards />
      <FeaturedCollections />
      <Lookbook />
      <Testimonials />
      <Newsletter />
    </div>
  );
};
