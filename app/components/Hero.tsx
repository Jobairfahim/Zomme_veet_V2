import React from 'react';
import Image from 'next/image';


const Hero = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 flex flex-col gap-10 md:flex-row items-center">
        <div className="md:w-1/2 mb-12 md:mb-0 md:pr-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Virtual Vet Visits, <span className="text-primary">Real Care</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Connect with Dr. Michelle Lapera for expert veterinary care from the comfort of your home. 
            Fast, affordable, and convenient telemedicine for your beloved pets.
          </p>
          <button className="bg-emerald-500 text-white text-lg px-8 py-3 rounded-lg">
            Schedule Your First Visit
          </button>
        </div>
        <div className="md:w-1/2">
          <div className="rounded-[24px] shadow-xl overflow-hidden ml-30" style={{ width: 468, height: 312 }}>
                <Image
                    src="https://i.postimg.cc/QMsmwHxW/unsplash-X3VRnoyj3Gw.png"
                    alt="Veterinarian with dog"
                    width={468}
                    height={312}
                    className="object-cover w-full h-full rounded-[24px]"
                />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;