import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSlider from '@/components/HeroSlider';
import BackToTop from '@/components/BackToTop';
import { BookOpen, GraduationCap, Users, Heart, TrendingUp, Award } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section>
        <HeroSlider />
      </section>

      {/* About Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold">About Shiksha Kranti Sewa Samiti</h2>
        </div>

        <div className="max-w-4xl mx-auto text-lg space-y-6 leading-relaxed text-center">
          <h3 className="text-2xl font-semibold">Transforming Lives Through Education</h3>

          <p>
            Shiksha Kranti Sewa Samiti is dedicated to providing quality education and opportunities
            to underprivileged children across India. Since our inception, we have been working
            tirelessly to bridge the educational gap and create a more equitable society.
          </p>

          <p>
            Our mission is to ensure that every child, regardless of their socio-economic background,
            has access to quality education and the resources they need to succeed. We believe that
            education is the key to breaking the cycle of poverty and creating lasting social change.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">
            <div className="text-center">
              <h3 className="text-4xl font-bold">5000+</h3>
              <p className="mt-2">Students Helped</p>
            </div>

            <div className="text-center">
              <h3 className="text-4xl font-bold">50+</h3>
              <p className="mt-2">Active Programs</p>
            </div>

            <div className="text-center">
              <h3 className="text-4xl font-bold">100+</h3>
              <p className="mt-2">Volunteers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold">Our Programs</h2>
          <p className="text-lg mt-2">
            We offer comprehensive programs designed to empower communities through education and skill development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">

          {/* Program Card */}
          <div className="p-6 bg-gray-100 rounded-xl shadow">
            <BookOpen className="mx-auto mb-4" size={40} />
            <h3 className="text-xl font-semibold mb-2 text-center">Primary Education</h3>
            <p className="text-center">
              Providing foundational education to children in remote and underserved areas.
            </p>
          </div>

          <div className="p-6 bg-gray-100 rounded-xl shadow">
            <TrendingUp className="mx-auto mb-4" size={40} />
            <h3 className="text-xl font-semibold mb-2 text-center">Skill Development</h3>
            <p className="text-center">
              Empowering youth with vocational training and job-ready skills.
            </p>
          </div>

          <div className="p-6 bg-gray-100 rounded-xl shadow">
            <Heart className="mx-auto mb-4" size={40} />
            <h3 className="text-xl font-semibold mb-2 text-center">Women Empowerment</h3>
            <p className="text-center">
              Supporting women through education and entrepreneurship programs.
            </p>
          </div>

          <div className="p-6 bg-gray-100 rounded-xl shadow">
            <Users className="mx-auto mb-4" size={40} />
            <h3 className="text-xl font-semibold mb-2 text-center">Career Guidance</h3>
            <p className="text-center">
              Providing mentorship and counseling to help students make informed decisions.
            </p>
          </div>

          <div className="p-6 bg-gray-100 rounded-xl shadow">
            <Award className="mx-auto mb-4" size={40} />
            <h3 className="text-xl font-semibold mb-2 text-center">Scholarship Program</h3>
            <p className="text-center">
              Offering financial assistance to deserving students.
            </p>
          </div>

          <div className="p-6 bg-gray-100 rounded-xl shadow">
            <GraduationCap className="mx-auto mb-4" size={40} />
            <h3 className="text-xl font-semibold mb-2 text-center">Health & Nutrition</h3>
            <p className="text-center">
              Ensuring students receive nutritious meals and basic healthcare.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold">Our Impact</h2>
          <p className="text-lg mt-2">Making a real difference in communities</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-6xl mx-auto text-center">
          <div>
            <h3 className="text-4xl font-bold">5000+</h3>
            <p>Students Educated</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">50+</h3>
            <p>Villages Reached</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">100+</h3>
            <p>Active Volunteers</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">15+</h3>
            <p>Years of Service</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Make a Difference Today</h2>
          <p className="text-lg mb-8">
            Your support can change lives. Join us in our mission to provide education for all.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
              Donate Now
            </button>
            <button className="px-8 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700">
              Become a Volunteer
            </button>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
    </div>
  );
}
