import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Nami's Collection — 24 Fashion Avenue, Gulberg III, Lahore. hello@namiscollection.com",
  openGraph: {
    title: "Contact | Nami's Collection",
    description: "We'd love to hear from you."
  }
};

export default function ContactPage() {
  return <ContactClient />;
}
