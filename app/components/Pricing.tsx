import React from 'react';
import { FaCheck } from 'react-icons/fa';

const Pricings = () => {
  return (
    <section id="#pricing" className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-16 tracking-tight">
          Pricing
        </h1>

        {/* Pricing Cards Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          
          {/* Single Consultation Card */}
          <div className="bg-white border-2 border-gray-100 rounded-2xl p-10 shadow-lg hover:shadow-xl transition-all duration-300">
            {/* Price Section */}
            <div className="text-center mb-8">
              <div className="flex justify-center items-baseline">
                <span className="text-6xl font-bold text-gray-900">$75</span>
              </div>
              <p className="text-xl text-gray-600 mt-3 font-medium">per consultation</p>
            </div>

            {/* CTA Button */}
            <button className="w-full bg-emerald-500 hover:bg-emerald-700 text-white text-lg font-semibold py-4 px-6 rounded-xl transition-colors duration-200 mb-10 shadow-md hover:shadow-lg">
              Book Now
            </button>

            {/* Features List */}
            <ul className="space-y-5">
              <li className="flex items-start text-lg text-gray-700">
                <svg className="w-6 h-6 text-green-500 mr-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                30 min video call
              </li>
              <li className="flex items-start text-lg text-gray-700">
                <svg className="w-6 h-6 text-green-500 mr-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                Prescription management
              </li>
            </ul>
          </div>

          {/* Annual Subscription Card */}
          <div className="bg-white border-2 border-gray-100 rounded-2xl p-10 shadow-lg hover:shadow-xl transition-all duration-300">
            {/* Price Section */}
            <div className="text-center mb-8">
              <div className="flex justify-center items-baseline">
                <span className="text-6xl font-bold text-gray-900">$300</span>
              </div>
              <p className="text-xl text-gray-600 mt-3 font-medium">per year</p>
            </div>

            {/* CTA Button */}
            <button className="w-full bg-amber-500 hover:bg-amber-700 text-white text-lg font-semibold py-4 px-6 rounded-xl transition-colors duration-200 mb-10 shadow-md hover:shadow-lg">
              Subscribe Now
            </button>

            {/* Features List */}
            <ul className="space-y-5">
              <li className="flex items-start text-lg text-gray-700">
                <svg className="w-6 h-6 text-green-500 mr-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                6 consultations included
              </li>
              <li className="flex items-start text-lg text-gray-700">
                <svg className="w-6 h-6 text-green-500 mr-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                50% off additional visits ($37.50 each)
              </li>
              <li className="flex items-start text-lg text-gray-700">
                <svg className="w-6 h-6 text-green-500 mr-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                Priority scheduling
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricings;