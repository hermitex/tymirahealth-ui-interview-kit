import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Activity, Calendar, Clock, Shield, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto text-center container">
        <div className="mx-auto max-w-4xl">
          <Badge className="bg-blue-100 hover:bg-blue-100 mb-6 text-blue-800">
            🏥 Trusted Healthcare Since 2010
          </Badge>
          <h1 className="mb-6 font-bold text-gray-900 text-5xl md:text-6xl leading-tight">
            Your Health,
            <span className="block text-blue-600">Our Priority</span>
          </h1>
          <p className="mb-8 text-gray-600 text-xl leading-relaxed">
            Experience world-class healthcare with our team of expert
            physicians, advanced medical technology, and personalized treatment
            plans designed for your unique needs.
          </p>
          <div className="flex sm:flex-row flex-col justify-center items-center gap-4">
            <Link
              href="/organizations"
              className="bg-blue-600 hover:bg-blue-700 px-8 py-3 text-lg"
            >
              <Calendar className="mr-2 w-5 h-5" />
              Schedule Appointment
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="gap-8 grid grid-cols-1 md:grid-cols-4 mt-16">
          <div className="text-center">
            <div className="flex justify-center items-center mb-4">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <div className="font-bold text-gray-900 text-3xl">50K+</div>
            <div className="text-gray-600">Patients Treated</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center items-center mb-4">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <div className="font-bold text-gray-900 text-3xl">99%</div>
            <div className="text-gray-600">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center items-center mb-4">
              <Clock className="w-8 h-8 text-purple-600" />
            </div>
            <div className="font-bold text-gray-900 text-3xl">24/7</div>
            <div className="text-gray-600">Emergency Care</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center items-center mb-4">
              <Activity className="w-8 h-8 text-red-600" />
            </div>
            <div className="font-bold text-gray-900 text-3xl">15+</div>
            <div className="text-gray-600">Specialties</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
