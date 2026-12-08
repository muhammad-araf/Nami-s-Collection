"use client";

export default function NewsletterForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="Email address" required /><button>Subscribe</button></form>
  );
}
