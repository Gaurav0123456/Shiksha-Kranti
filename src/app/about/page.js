import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { Target, Eye, Award, Users, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="bg-gray-100 py-16 text-center px-4">
        <h1 className="text-4xl font-bold mb-4">About Us</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Learn about our journey, mission, and commitment to transforming lives through education
        </p>
      </section>

      {/* Our Story */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-8">Our Story</h2>
        <div className="space-y-4 text-lg leading-relaxed">
          <p>
            Shiksha Kranti Sewa Samiti was founded with a simple yet powerful belief: every child deserves
            access to quality education, regardless of their socio-economic background. What started as a
            small initiative in a single village has now grown into a movement touching thousands of lives
            across India.
          </p>
          <p>
            For over 15 years, we have been working tirelessly to bridge the educational gap and create
            opportunities for underprivileged children. Our dedicated team of educators, volunteers, and
            supporters work together to ensure that no child is left behind.
          </p>
          <p>
            Today, we operate in over 50 villages, running multiple educational programs and impacting
            thousands of lives. But our journey has just begun, and we continue to expand our reach every day.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <Target /> Our Mission
            </h3>
            <p className="text-lg">
              To provide quality education and skill development opportunities to underprivileged children
              and youth, empowering them to break the cycle of poverty and build a better future.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <Eye /> Our Vision
            </h3>
            <p className="text-lg">
              A world where every child has access to quality education and equal opportunities to succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-12">Our Core Values</h2>
        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div>
            <Heart className="mx-auto mb-4" size={40} />
            <h4 className="text-xl font-semibold mb-2">Compassion</h4>
            <p>We approach every child with empathy, recognizing their unique potential.</p>
          </div>

          <div>
            <Award className="mx-auto mb-4" size={40} />
            <h4 className="text-xl font-semibold mb-2">Excellence</h4>
            <p>We deliver the highest quality education to every child we serve.</p>
          </div>

          <div>
            <Users className="mx-auto mb-4" size={40} />
            <h4 className="text-xl font-semibold mb-2">Collaboration</h4>
            <p>We work together with communities and partners to create lasting change.</p>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-gray-100 px-6">
        <h2 className="text-3xl font-semibold text-center mb-12">Our Impact in Numbers</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-4xl font-bold">5000+</h3>
            <p className="mt-2 text-lg">Students Educated</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">50+</h3>
            <p className="mt-2 text-lg">Villages Reached</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">100+</h3>
            <p className="mt-2 text-lg">Active Volunteers</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">15+</h3>
            <p className="mt-2 text-lg">Years of Service</p>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
    </div>
  );
}
