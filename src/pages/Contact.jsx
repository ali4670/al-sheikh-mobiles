import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-32 pb-20 container bg-white text-black min-h-screen">
      <h1 className="text-4xl font-bold mb-10">Contact Us | اتصل بنا</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 border rounded-2xl flex flex-col items-center text-center gap-4">
          <Phone className="text-primary" size={32} />
          <h3 className="font-bold">Call Us</h3>
          <p className="text-gray-500">+963 933 123 456</p>
        </div>
        <div className="p-8 border rounded-2xl flex flex-col items-center text-center gap-4">
          <Mail className="text-primary" size={32} />
          <h3 className="font-bold">Email Us</h3>
          <p className="text-gray-500">info@al-sheikh.com</p>
        </div>
        <div className="p-8 border rounded-2xl flex flex-col items-center text-center gap-4">
          <MapPin className="text-primary" size={32} />
          <h3 className="font-bold">Visit Us</h3>
          <p className="text-gray-500">Damascus, Syria</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
