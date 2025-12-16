import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';


interface TeamMember {
  name: string;
  bio: string;
  img: string;
  bgColor: string;
  textColor: string;
  specialty: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Muaaz",
    bio: "Hirex isn't just a company, it's a family. We look out for each other, grow together, and create something meaningful every day. It's the kind of place where people matter just as much as the work we do. The process was smooth and saved us weeks of effort.",
   img: "/images/TestimonialImg01.jpg",
    bgColor: "bg-blue-600",
    textColor: "text-blue-600",
    specialty: "Finance & Operation Manager at a leading Australian company"
  },
  {
    name: "Ashvika",
    bio: "I am proud to be part of a team that is dedicated to delivering exceptional service. Working here has given me the opportunity to grow professionally in a supportive environment where every contribution is valued and appreciated. The positive culture and commitment to excellence at Hirex inspire me to give my best every day.",
    img: "/images/TestimonialImg02.jpg",
    bgColor: "bg-purple-600",
    textColor: "text-purple-600",
    specialty: "Team Lead at a leading Australian company",
  },
  {
    name: "Nimeesha",
    bio: "We don't just find jobs we build futures with care, integrity, and unwavering commitment. Every interaction reflects our passion for connecting people with the right opportunities. Being part of Hirex feels less like work, and more like family.",
    img: "/images/TestimonialImg04.jpg",
    bgColor: "bg-green-600",
    textColor: "text-green-600",
    specialty: "Assistant Accountant at a leading Australian company",
  },
  {
    name: "Tanushree",
    bio: "Working at HireX has been such a fulfilling experience. Despite the fast-paced nature of the job, the team's friendly, down to earth vibe makes every day enjoyable. What I appreciate most is how much they genuinely care about our wellbeing and truly value the effort we put into our work, it makes all the difference.",
    img: "/images/TestimonialImg08.jpg",
    bgColor: "bg-orange-600",
    textColor: "text-orange-600",
    specialty: "Allocations consultant at a leading Australian company",
  },
  {
    name: "Amanda",
    bio: "Working at Hirex has been a truly rewarding experience. The flexibility in work arrangements and the supportive leadership have made it easier to adapt and grow within the role. The training provided was well-structured and helped me gain confidence in a new market. I appreciate the opportunities for development and the competitive package offered. It's a great environment to learn, contribute, and thrive.",
    img: "/images/TestimonialImg05.jpg",
    bgColor: "bg-pink-600",
    textColor: "text-pink-600",
    specialty: "Account Support at a leading Australian company",
  },
  {
    name: "Sadeshani",
    bio: "Hirex definitely knows how to make you feel a part of the family They are incredibly flexible and easy to work with, making ever experience smooth and supportive. It truly is a team that respects your time, talent and well being!",
    img: "/images/TestimonialImg06.jpg",
    bgColor: "bg-indigo-600",
    textColor: "text-indigo-600",
    specialty: "Junior Consultant Allocations at a leading Australian company",
  },
  {
    name: "Rashen",
    bio: "Hirex has been very supportive and accommodating with transitioning into a new industry market. They opened the pathway for new opportunities and experiences, providing excellent training methods to ease the transition.",
    img: "/images/TestimonialImg09.jpg",
    bgColor: "bg-teal-600",
    textColor: "text-teal-600",
    specialty: "Account Support at a leading Australian company",
  },
  {
    name: "Jayani",
    bio: "I'm grateful to be part of the team at Hirex Pvt Ltd. From day one, I've felt supported and encouraged in my role as a Junior Allocation Consultant. The company culture is friendly, and everyone is focused on helping each other succeed.",
    img: "/images/TestimonialImg03.jpg",
    bgColor: "bg-cyan-600",
    textColor: "text-rose-600",
    specialty: "Junior Consultant at a leading Australian company",
  },
  {
    name: "Ransika",
    bio: "Hirex provides a truly collaborative and supportive work environment, making you feel valued from day one. Their flexibility, efficiency, and genuine respect for their team's time, skills, and well-being set them apart. It's a pleasure working with a company that prioritizes both professionalism and a people-first culture.",
    img: "/images/TestimonialImg07.jpg",
    bgColor: "bg-rose-600",
    textColor: "text-cyan-600",
    specialty: "Junior allocations consultant at a leading Australian company",
  }
];

const TeamSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [expandedCards, setExpandedCards] = useState<number[]>([]);

  // Responsive cards per view
  const getCardsPerView = () => {
    if (window.innerWidth >= 1024) return 3; // Desktop
    if (window.innerWidth >= 768) return 2; // Tablet
    return 1; // Mobile
  };

  const [cardsPerView, setCardsPerView] = useState(getCardsPerView);

  useEffect(() => {
    const handleResize = () => {
      setCardsPerView(getCardsPerView());
      setCurrentSlide(0); // Reset to first slide on resize
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxSlides = Math.ceil(teamMembers.length / cardsPerView) - 1;

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide(prev => prev >= maxSlides ? 0 : prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, [maxSlides, isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % (maxSlides + 1));
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + maxSlides + 1) % (maxSlides + 1));
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Standardize bio to same length (first 120 characters)
  const getStandardizedBio = (bio: string) => {
    return bio.substring(0, 120);
  };

  const toggleExpanded = (index: number) => {
    setExpandedCards(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section id="team" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-gray-900"> Hear from our Employees</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
           Trusted by companies across Sri Lanka to deliver reliable, effective, and tailored workforce solutions.
          </p>
        </div>

        <div 
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Slider Container */}
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`
              }}
            >

                {teamMembers.map((member, index) => {
                const isExpanded = expandedCards.includes(index);
                const standardBio = getStandardizedBio(member.bio);
                const hasMoreContent = member.bio.length > 120;
                
                return (
             <div 
  key={index}
  className={`flex-none w-full ${
    cardsPerView === 3 ? 'lg:w-1/3' : cardsPerView === 2 ? 'md:w-1/2' : ''
  } px-4`}
>
  <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col min-h-[450px]">
    <div className="text-center mb-6">
      <img 
        src={member.img}
        alt={member.name}
        className="w-28 h-28 rounded-full mx-auto mb-6 object-cover shadow-lg ring-4 ring-white"
      />
      <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
    </div>
    
    {/* Bio with toggle */}
    <div className="text-center flex-1 flex flex-col">
      <div className="mb-6">
        <p 
          className={`text-gray-600 text-base leading-relaxed mb-3 transition-all duration-300 ${
            isExpanded ? '' : 'line-clamp-4'
          }`}
        >
          {member.bio}
        </p>

        {hasMoreContent && (
          <button
            onClick={() => toggleExpanded(index)}
            className={`text-sm font-semibold ${member.textColor} hover:opacity-80 transition-opacity duration-200 focus:outline-none`}
          >
            {isExpanded ? 'See less' : 'See more'}
          </button>
        )}
      </div>

      <div className="mt-auto">
        <div className="flex justify-center space-x-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
        <p className={`text-sm ${member.textColor} font-semibold bg-gray-50 px-4 py-2 rounded-lg`}>
          {member.specialty}
        </p>
      </div>
    </div>
  </div>
</div>

                );
              })}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute -left-6 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white text-gray-700 p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 z-10 border border-gray-200"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute -right-6 top-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white text-gray-700 p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 z-10 border border-gray-200"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Clean Minimal Indicators */}
        <div className="flex justify-center space-x-3 mt-12">
          {[...Array(maxSlides + 1).keys()].map((index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 ${
                currentSlide === index
                  ? 'w-8 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full'
                  : 'w-2 h-2 bg-gray-300 hover:bg-gray-400 rounded-full'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSlider;