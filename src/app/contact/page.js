// app/contact/page.js
import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';
import ContactMap from '../components/ContactMap';

export const metadata = {
  title: 'Contact Us - Tuturn',
  description: 'Get in touch with us. Send us a message or visit our office. We\'re here to help you with all your tutoring needs.',
  keywords: 'contact, support, help, tutoring, education, get in touch'
};

export default function ContactPage() {
  const contactBreadcrumbs = [
    { label: "Home", href: "/", current: false },
    { label: "Contact", current: true }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <PageHero 
        title="Contact"
        desc="Get in touch with us"
        breadcrumbs={contactBreadcrumbs}
        backgroundImage="/images/breadcrumb.jpg"
      />

      {/* Contact Form Section */}
      <ContactForm />

      {/* Map Section */}
      <ContactMap />
    </div>
  );
}