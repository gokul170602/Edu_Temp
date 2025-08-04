// components/ContactMap.jsx
'use client';

import { useState } from 'react';
import { MapPin, Phone, Star, ExternalLink } from 'lucide-react';

export default function ContactMap() {
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  // Company information
  const companyInfo = {
    name: "Envato Pty Ltd",
    address: "Level 7/180 Flinders St, Melbourne VIC 3000, Australia",
    phone: "+61 3 9421 5888",
    rating: 4.1,
    totalReviews: "3হাজার পর্যালোচনা", // Bengali text as shown in image
    website: "envato.com"
  };

  const handleMapLoad = () => {
    setIsMapLoaded(true);
  };

  const openInGoogleMaps = () => {
    const address = encodeURIComponent(companyInfo.address);
    window.open(`https://maps.google.com/?q=${address}`, '_blank');
  };

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Find Us on Map
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Visit our office or get in touch with us. We're here to help you succeed.
          </p>
        </div>

        {/* Map Container */}
        <div className="relative bg-gray-100 rounded-xl overflow-hidden shadow-lg">
          {/* Company Info Card */}
          <div className="absolute top-6 left-6 z-10 bg-white rounded-lg shadow-lg p-4 max-w-sm">
            <div className="flex items-start space-x-3">
              {/* Company Logo/Icon */}
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-green-600" />
              </div>
              
              {/* Company Details */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  {companyInfo.name}
                </h3>
                <p className="text-xs text-gray-600 mb-2 leading-relaxed">
                  {companyInfo.address}
                </p>
                
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(companyInfo.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-600">
                    {companyInfo.rating} • {companyInfo.totalReviews}
                  </span>
                </div>
                
                {/* Phone */}
                <div className="flex items-center space-x-1 mb-2">
                  <Phone className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-600">{companyInfo.phone}</span>
                </div>
                
                {/* Actions */}
                <div className="flex space-x-2">
                  <button
                    onClick={openInGoogleMaps}
                    className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center space-x-1"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Map Iframe */}
          <div className="relative h-96 md:h-[500px]">
            {!isMapLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading map...</p>
                </div>
              </div>
            )}
            
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.843821314539!2d144.95373431531546!3d-37.81720997975166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sEnvato!5e0!3m2!1sen!2sau!4v1635123456789!5m2!1sen!2sau"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={handleMapLoad}
              className="w-full h-full"
            ></iframe>
          </div>

          {/* Map Controls Overlay */}
          <div className="absolute bottom-6 right-6 flex flex-col space-y-2">
            <button
              onClick={openInGoogleMaps}
              className="bg-white hover:bg-gray-50 text-gray-800 p-3 rounded-lg shadow-lg transition-colors duration-200 flex items-center space-x-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="text-sm font-medium">Open in Google Maps</span>
            </button>
          </div>
        </div>

        {/* Additional Location Info */}
        <div className="mt-12 grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Our Location</h3>
            <p className="text-gray-600 text-sm">
              Located in the heart of Melbourne's business district
            </p>
          </div>
          
          <div className="p-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Contact</h3>
            <p className="text-gray-600 text-sm">
              Call us during business hours for immediate assistance
            </p>
          </div>
          
          <div className="p-6">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Trusted by Many</h3>
            <p className="text-gray-600 text-sm">
              Thousands of satisfied customers worldwide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}